// config/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Replace these values with your own Firebase Web App configuration if needed
const firebaseConfig = {
  apiKey: "AIzaSyCcjmT528_EmU2CVN7DcX_pQkVapfLIRIY",
  authDomain: "campuslostandfound-ace3a.firebaseapp.com",
  projectId: "campuslostandfound-ace3a",
  storageBucket: "campuslostandfound-ace3a.firebasestorage.app",
  messagingSenderId: "1080482078584",
  appId: "1:1080482078584:web:3a7e717f391495b90df28d",
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize and export Cloud Firestore Database instance
export const db = getFirestore(app);