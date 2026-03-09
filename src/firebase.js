
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCkvj8yT6May0tvrLGsNuJPSMgy4zYvnKA",
  authDomain: "eventsnew-6db48.firebaseapp.com",
  projectId: "eventsnew-6db48",
  storageBucket: "eventsnew-6db48.firebasestorage.app",
  messagingSenderId: "721792322158",
  appId: "1:721792322158:web:199bc29de9b5b8b9f2747f",
  measurementId: "G-Z8H43WD8JV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);


