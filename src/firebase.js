import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";

const firebaseConfig = {
apiKey: "AIzaSyDrkMg8zR185AcOYGuEV9EiKtb06GpaU30",
authDomain: "collegehub-4787a.firebaseapp.com",
databaseURL: "https://collegehub-4787a-default-rtdb.firebaseio.com",
projectId: "collegehub-4787a",
storageBucket: "collegehub-4787a.firebasestorage.app",
messagingSenderId: "509171230923",
appId: "1:509171230923:web:fc2bb18c9ad9e45ba6d34e"
};

let app;
let auth;
let googleProvider;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
} catch {
  console.log("Firebase initialized with dummy or invalid config. Add your keys to .env");
}

export { auth, googleProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged };
