// Import required Firebase functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions } from 'firebase/functions';

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCfv23Ml0r3XJ9m7d34VxH00ast5e4wjJQ",
  authDomain: "go-green-gromesinc---098989ipo.firebaseapp.com",
  projectId: "go-green-gromesinc---098989ipo",
  storageBucket: "go-green-gromesinc---098989ipo.firebasestorage.app",
  messagingSenderId: "436027638523",
  appId: "1:436027638523:web:c8e539505eb85bb064a65e",
  measurementId: "G-LYGZ309ZJP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const storage = getStorage(app);
export const functions = getFunctions(app);
export { db };

export default app;
