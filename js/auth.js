import { auth } from "./firebaseconfig.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";

auth.onAuthStateChanged(user => {
    if(user){
        if(window.location.pathname.includes("login.html") || window.location.pathname.includes("signup.html")){
            window.location = "index.html";
        }
    }
});

// -------- SIGNUP --------
document.getElementById("signupForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Signup successful!");
        window.location = "resume.html";
      })
      .catch((error) => alert(error.message));
});

// -------- LOGIN --------
document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Login successful!");
        window.location = "index.html";
      })
      .catch((error) => alert(error.message));
});


// -------- LOGOUT --------
window.logout = function() {
    signOut(auth)
      .then(() => {
        window.location = "login.html";
      })
      .catch((error) => alert(error.message));
};
