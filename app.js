// ======================================
// DoNhayVIP
// app.js
// ======================================

import { auth, db } from "../firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

import {
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// =============================
// Kiểm tra đăng nhập
// =============================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        location.href = "login.html";

        return;

    }

    const ref = doc(db, "users", user.uid);

    const snap = await getDoc(ref);

    if (!snap.exists()) return;

    const data = snap.data();

    if (document.getElementById("welcomeUser"))
        document.getElementById("welcomeUser").innerHTML =
            "Xin chào, " + data.username;

    if (document.getElementById("userKey"))
        document.getElementById("userKey").innerHTML =
            data.key;

    if (document.getElementById("expire"))