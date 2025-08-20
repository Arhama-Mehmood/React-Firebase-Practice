import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyARoTNobBrAiJ0REhmFkCJpgtzxouAbVvI",
  authDomain: "fir-authreactpractice.firebaseapp.com",
  projectId: "fir-authreactpractice",
  storageBucket: "fir-authreactpractice.firebasestorage.app",
  messagingSenderId: "322968401712",
  appId: "1:322968401712:web:b05b87489ae4c8d3a4faf5",
  databaseURL:"https://fir-authreactpractice-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Realtime Database and get a reference to the service
const database = getDatabase(app);

export const db=getFirestore(app);