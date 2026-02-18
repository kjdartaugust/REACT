import { create } from "zustand";
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged 
} from 'firebase/auth';
import { auth } from '../services/firebaseConfig';
 const useuserStore = create((set) => ({

  
 }))

 export default useuserStore