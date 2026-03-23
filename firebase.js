// firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD520WsJluFcG4vJ6nAlaFaB6vMK61kQmY",
  authDomain: "ocean-collection.firebaseapp.com",
  projectId: "ocean-collection",
  storageBucket: "ocean-collection.firebasestorage.app",
  messagingSenderId: "576971770017",
  appId: "1:576971770017:web:703f6c1133e6194ef4c8e0",
  measurementId: "G-8G8P2J6DEB",
  databaseURL: "https://ocean-collection-default-rtdb.firebaseio.com/"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

export { database, auth };