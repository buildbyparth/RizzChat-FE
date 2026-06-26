// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBzzlO9gwyi3suV0prd3xfwEbecQTeKRps",
  authDomain: "auth-1206-6e148.firebaseapp.com",
  projectId: "auth-1206-6e148",
  storageBucket: "auth-1206-6e148.firebasestorage.app",
  messagingSenderId: "659590835790",
  appId: "1:659590835790:web:5f40c6d179b8d5316add1f",
  measurementId: "G-FWFDF3J7J7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;
