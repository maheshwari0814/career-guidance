import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDMZMeBEN3bYOlmKehuEHQNzRZuI5QgYJU",
  authDomain: "carrer-guidance-7398a.firebaseapp.com",
  projectId: "carrer-guidance-7398a",
  storageBucket: "carrer-guidance-7398a.firebasestorage.app",
  messagingSenderId: "790555549089",
  appId: "1:790555549089:web:1e2519261ca10e95353fe0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
