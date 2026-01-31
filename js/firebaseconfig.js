import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBNWhXmBPovEyXCXDmNLZtKBSU0_zNC5SA",
  authDomain: "famhack-35dff.firebaseapp.com",
  projectId: "famhack-35dff",
  storageBucket: "famhack-35dff.firebasestorage.app",
  messagingSenderId: "682159733514",
  appId: "1:682159733514:web:36b700009e182052fcd8f3",
  measurementId: "G-1RCW240Q2T"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
