import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAHySyh6ov9DrBdf56Fca3ngVBkSvLkiYc",
  authDomain: "postflow-scheduler.firebaseapp.com",
  projectId: "postflow-scheduler",
  storageBucket: "postflow-scheduler.firebasestorage.app",
  messagingSenderId: "306529479203",
  appId: "1:306529479203:web:55fe963c700c1d3b621f96"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);
export const logOut = () => signOut(auth);