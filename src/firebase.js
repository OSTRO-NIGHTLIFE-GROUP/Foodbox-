import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB9HXWyjUNnrPYnAB0hqpcfuPJvWuB2Q24",
  authDomain: "foodbox-14194.firebaseapp.com",
  projectId: "foodbox-14194",
  storageBucket: "foodbox-14194.firebasestorage.app",
  messagingSenderId: "1014400739037",
  appId: "1:1014400739037:web:457da04f611baba10bdd34",
  measurementId: "G-XGWV08XNYE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
