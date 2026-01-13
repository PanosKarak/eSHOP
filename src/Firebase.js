import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBZox3XkCt-EIZOvTtSAAl0-IZ-2O0hpoQ",
  authDomain: "eshop-468b7.firebaseapp.com",
  projectId: "eshop-468b7",
  storageBucket: "eshop-468b7.firebasestorage.app",
  messagingSenderId: "334909814476",
  appId: "1:334909814476:web:f348a70a2c98e1bc923469",
  measurementId: "G-56C85T7J9T"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
