import { create } from "zustand";
import { auth } from "../services/firebaseConfig";
import { signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";



const useAuthStore = create((set) => ({
  currentUser: null,
  loading: false,
  
  signUp: async (EmailAuthCredential, password) => {
    try {
      const userCredintials = await createUserWithEmailAndPassword(auth, email, password)
      const user = userCredintials.user   
       set({currentUser: user})
       return{success: true}
    }
    catch (error) {
      return{}
    }
  },

  signIn: async (email, password) => {
    try{
      const userCredintials = await signInWithEmailAndPassword(auth, email, password)
      set({currentUser: userCredintials.user})
      return{success: true}
    }
    catch (error){
      return {success: false, error:error.message}
    }
  },
  signOut: async (email, password) => {
    try{
    await signOut(auth)
    set({currentUser: null})
    return{success: true}
  }
  catch (error) {
    return{success: false, error: error.message}
  }},
  initializeAuth: () => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      set({currentUser: user, loading: false})
    })
    return unsubscribe
  }
}))

export default useAuthStore;