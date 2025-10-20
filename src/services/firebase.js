// src/services/firebase.js
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDAGRnUsygwkkU2PrgwV0zaau3T0bM2Rc8",
  authDomain: "appinmo-7bac3.firebaseapp.com",
  projectId: "appinmo-7bac3",
  storageBucket: "appinmo-7bac3.firebasestorage.app",
  messagingSenderId: "23562574583",
  appId: "1:23562574583:web:a3c2f505f3e8a92a9811f2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);