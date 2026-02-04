import { create } from "zustand";
import { v4 as uuid } from 'uuid';
import { db } from "../services/firebaseConfig";
import { collection, addDoc, updateDoc, doc, getDoc, getDocs, deleteDoc } from "firebase/firestore";



const useUsersStore = create((set) => ({
  users: [
    // { name: 'Tony', email: 'tony@email.com', id: uuid() }
  ],
  //fetch all users
  fetchUsers: async () => {
    const snapshot = await getDocs(collection(db, "users"))
    const usersData = snapshot.docs.map((docSnap) => ({
     id:docSnap.id,...docSnap.data()
    }) )
    set({users: usersData})
  },

  // add function async

addNewUser: async (newUser) => {
  const docRef = await addDoc(collection(db, "users"), newUser);
  
  set((state) => ({
    users: [...state.users, { id: docRef.id, ...newUser }]
  }));
},

  // addNewUser: (newUser) => set((state) => ({
  //   users: [...state.users, { ...newUser, id: uuid() }]
  // })),

  removeUser: async (id) => {
  // Delete from Firestore
  const userRef = doc(db, "users", id);
  await deleteDoc(userRef); // imported deleteDoc from firebase
  
  // Update local state
  set((state) => ({
    users: state.users.filter(user => user.id !== id)
  }));
},

  // removeUser: (id) => set((state) => ({
  //   users: state.users.filter(user => user.id !== id)
  // })),

  editUser: async (userId, newUserDetails) => {
  // Update in Firestore
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, newUserDetails);
  
  // Update local state
  set((state) => ({
    users: state.users.map((user) => 
      user.id === userId ? { ...user, ...newUserDetails } : user
    )
  }));
}
  // editUser: (userId, newUserDetails) => set((state) => ({
  //   users: state.users.map((user) => {
  //     if (user.id === userId)
  //     {
  //       return newUserDetails
  //     }
  //     else{
  //       return user
  //     }
  //   })
  // })),

}));

export default useUsersStore;