// ✅ Import Firebase core and auth
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

// ✅ Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUkhonAYeKz3Ch2RY4T3k5uyOW-HcHJOY",
  authDomain: "graminkarts.firebaseapp.com",
  projectId: "graminkarts",
  storageBucket: "graminkarts.firebasestorage.app",
  messagingSenderId: "500195043517",
  appId: "1:500195043517:web:9928700c42f1b4a6ba6fd4",
  measurementId: "G-4M9DQWKKNE"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ✅ Get form references
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

// ✅ Handle login form submission
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // Prevent form refresh

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  try {
    // Sign in the user
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log("User signed in:", user.uid);

    // Redirect to homepage/dashboard
    alert(`Welcome back, ${user.email}! 🚀`);
    window.location.href = "dashboard.html";

  } catch (error) {
    console.error("Login error:", error.code, error.message);
    alert("Login failed: " + error.message);
  }
});
