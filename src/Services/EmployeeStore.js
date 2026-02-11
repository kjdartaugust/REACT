// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDW0ldmYN57GI41qqOjnODuyWOh2mbZcP0",
  authDomain: "employee-app-bc6e5.firebaseapp.com",
  projectId: "employee-app-bc6e5",
  storageBucket: "employee-app-bc6e5.firebasestorage.app",
  messagingSenderId: "690325222905",
  appId: "1:690325222905:web:d329011617fc1d1600b928",
  measurementId: "G-5RDC08DZG1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getFirestore(app)

export {db}