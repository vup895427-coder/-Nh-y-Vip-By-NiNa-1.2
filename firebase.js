// ===============================
// DoNhayVIP
// firebase.js
// ===============================

// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

import { getDatabase } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-database.js";

// ===============================
// Firebase Config
// ===============================

const firebaseConfig = {

    apiKey: "YOUR_API_KEY",

    authDomain: "YOUR_PROJECT.firebaseapp.com",

    projectId: "YOUR_PROJECT",

    storageBucket: "YOUR_PROJECT.appspot.com",

    messagingSenderId: "123456789",

    appId: "1:123456789:web:xxxxxxxxxxxxxxxx",

    databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com"

};

// ===============================
// Initialize
// ===============================

const app = initializeApp(firebaseConfig);

// Authentication
const auth = getAuth(app);

// Firestore
const db = getFirestore(app);

// Realtime Database
const rtdb = getDatabase(app);

// Export
export {

    auth,

    db,

    rtdb

};