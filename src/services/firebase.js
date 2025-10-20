import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database"; // Necesario para Realtime Database


const firebaseConfig = {
  apiKey: "AIzaSyDAGRnUsygwkkU2PrgwV0zaau3T0bM2Rc8",
  authDomain: "appinmo-7bac3.firebaseapp.com",
  projectId: "appinmo-7bac3",
  storageBucket: "appinmo-7bac3.firebasestorage.app",
  messagingSenderId: "23562574583",
  appId: "1:23562574583:web:a3c2f505f3e8a92a9811f2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);