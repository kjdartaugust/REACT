import { create } from "zustand";
import { db } from "../Services/EmployeeStore";
import { addDoc, getDocs, collection, doc, deleteDoc, updateDoc } from "firebase/firestore";

const useEmployeeStore = create((set) => ({

  users: [],

  newEmployee: async(user) => {
    const docRef = await addDoc(collection(db, "users"), user)

    set((state) => ({
      users: [...state.users,{id: docRef.id, ...user}]
    }))

  },

  fetchEmployee: async() => {
    const snapShot = await getDocs(collection(db, "users"));
    const usersData = snapShot.docs.map((docSnap) => ({
     id: docSnap.id, ...docSnap.data()
    }))

    set({users: usersData})
  },

  updateEmployee: async(id, newDetails) => {
     const userRef = doc(db, "users", id);
  await updateDoc(userRef, newDetails);

  set((state) => ({
    users: state.users.map((user) => 
      user.id === id ? { ...user, ...newDetails } : user
    )
  }));
  },

   deleteUser: async (id) => {
  // Delete from Firestore
  const userRef = doc(db, "users", id);
  await deleteDoc(userRef); // imported deleteDoc from firebase
  
  // Update local state
  set((state) => ({
    users: state.users.filter(user => user.id !== id)
  }));
},

  
})
)

export default useEmployeeStore