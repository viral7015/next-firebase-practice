import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDZbb9RNYCV030vb0K7VLjiEJKpuQ4740",
  authDomain: "fir-practice-2026-ecb6c.firebaseapp.com",
  projectId: "fir-practice-2026-ecb6c",
  storageBucket: "fir-practice-2026-ecb6c.firebasestorage.app",
  messagingSenderId: "303441303868",
  appId: "1:303441303868:web:80703bedf01ef995366639"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);