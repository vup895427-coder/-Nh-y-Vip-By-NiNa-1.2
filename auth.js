// ================================
// DoNhayVIP - auth.js
// ================================

import {
    auth,
    db
} from "../firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

/* ===========================
   ĐĂNG KÝ
=========================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirm = document.getElementById("confirmPassword").value;
        const key = document.getElementById("key").value.trim().toUpperCase();

        if (password !== confirm) {
            alert("Mật khẩu không khớp.");
            return;
        }

        try {

            // Kiểm tra key
            const keyRef = doc(db, "keys", key);
            const keySnap