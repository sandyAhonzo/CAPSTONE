// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCfsrUePOfVfFwx89Kt9WUiFrDfzDtciFg",
  authDomain: "adjaapp-a5cce.firebaseapp.com",
  projectId: "adjaapp-a5cce",
  storageBucket: "adjaapp-a5cce.firebasestorage.app",
  messagingSenderId: "191010667630",
  appId: "1:191010667630:web:7262909002b290f3a93a7f",
  measurementId: "G-Z9XBK62L8L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);