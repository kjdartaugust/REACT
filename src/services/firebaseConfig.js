// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDcgOZPT580JKU0tN8e8y9mc5pecpm1AZA",
  authDomain: "fir-exercise-edf4e.firebaseapp.com",
  projectId: "fir-exercise-edf4e",
  storageBucket: "fir-exercise-edf4e.firebasestorage.app",
  messagingSenderId: "105236753648",
  appId: "1:105236753648:web:79268e1671c86684a26635",
  measurementId: "G-H8V9TP154Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };