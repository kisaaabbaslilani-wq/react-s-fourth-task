import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDuWt12bRN8T3v03q978WbIMAd33uk9Zig",
  authDomain: "kisa-react.firebaseapp.com",
  projectId: "kisa-react",
  storageBucket: "kisa-react.firebasestorage.app",
  messagingSenderId: "15242010460",
  appId: "1:15242010460:web:c6de7930eef832e7032b99",
  measurementId: "G-8WE3SDVLY3"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);

// Google Provider
export const googleProvider =
  new GoogleAuthProvider();

// GitHub Provider
export const githubProvider =
  new GithubAuthProvider();

export const db = getFirestore(app);
export {app};