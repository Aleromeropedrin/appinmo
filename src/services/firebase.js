// src/services/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDxxxxxxxxxxxxxxxxxxxx", // ← pegá TU apiKey aquí
  authDomain: "appinmo-2025.firebaseapp.com",
  databaseURL: "https://appinmo-2025-default-rtdb.firebaseio.com",
  projectId: "appinmo-2025",
  storageBucket: "appinmo-2025.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);