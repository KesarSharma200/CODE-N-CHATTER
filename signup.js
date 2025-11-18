import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAUkhonAYeKz3Ch2RY4T3k5uyOW-HcHJOY",
  authDomain: "graminkarts.firebaseapp.com",
  projectId: "graminkarts",
  storageBucket: "graminkarts.firebasestorage.app",
  messagingSenderId: "500195043517",
  appId: "1:500195043517:web:9928700c42f1b4a6ba6fd4",
  measurementId: "G-4M9DQWKKNE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const registerForm = document.getElementById("registerForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  try {
    // Check if email already exists
    const methods = await fetchSignInMethodsForEmail(auth, email);
    if (methods.length > 0) {
      alert("This email is already registered! Redirecting to login...");
      window.location.href = "login.html";
      return;
    }

    // Register new user
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Registration successful! You can now login.");
    window.location.href = "login.html";

  } catch (error) {
    console.error("Signup error:", error.message);
    alert("Error: " + error.message);
  }
});
