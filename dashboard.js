// ==========================================
// DoNhayVIP
// dashboard.js
// ==========================================

import { auth, db } from "../firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// ===============================
// Kiểm tra đăng nhập
// ===============================

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        location.href = "login.html";
        return;
    }

    const ref = doc(db, "users", user.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) return;

    const data = snap.data();

    document.getElementById("welcomeUser").innerHTML =
        "Xin chào, " + data.username;

    document.getElementById("userKey").innerHTML =
        data.key || "Không có";

    document.getElementById("expire").innerHTML =
        data.expire || "Vĩnh viễn";

});

// ===============================
// Tạo độ nhạy
// ===============================

window.generateSensitivity = function () {

    function rand(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    document.getElementById("look").innerHTML = rand(180, 200);
    document.getElementById("red").innerHTML = rand(90, 100);
    document.getElementById("x2").innerHTML = rand(85, 100);
    document.getElementById("x4").innerHTML = rand(75, 95);
    document.getElementById("awm").innerHTML = rand(20, 40);
    document.getElementById("free").innerHTML = rand(60, 90);

};

// ===============================
// Logout
// ===============================

window.logout = async function () {

    await auth.signOut();

    location.href = "login.html";

};