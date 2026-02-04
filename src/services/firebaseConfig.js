// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD-IoqyDKSZ5bBzWJ35zwnZFpb1Suf8p7o",
  authDomain: "contactapp-1af3a.firebaseapp.com",
  projectId: "contactapp-1af3a",
  storageBucket: "contactapp-1af3a.firebasestorage.app",
  messagingSenderId: "416616577923",
  appId: "1:416616577923:web:38506354c12ab872eed4b6",
  measurementId: "G-0DYGSMZZK8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const db = getFirestore(app)

export {db}