
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAAKbh4FNXo__9Xa2vWVv_bmyIYSARXzqo",
    authDomain: "mobile-crib-c38cb.firebaseapp.com",
    databaseURL: "https://mobile-crib-c38cb-default-rtdb.firebaseio.com",
    projectId: "mobile-crib-c38cb",
    storageBucket: "mobile-crib-c38cb.firebasestorage.app",
    messagingSenderId: "714760801150",
    appId: "1:714760801150:web:bf641f3f95aea4b5e2812f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
