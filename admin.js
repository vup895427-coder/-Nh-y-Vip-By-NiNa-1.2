// =======================================
// DoNhayVIP
// admin/admin.js
// =======================================

import { auth, db } from "../firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

import {
    collection,
    doc,
    getDoc,
    getDocs
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

/* ===============================
   Kiểm tra Admin
================================ */

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        location.href = "../login.html";
        return;

    }

    const ref = doc(db, "users", user.uid);

    const snap = await getDoc(ref);