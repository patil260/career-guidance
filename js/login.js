import { getAuth, signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";
import { app } from "./firebase-config.js";

const auth = getAuth(app);
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // ✅ Save info in localStorage
    localStorage.setItem("studentEmail", user.email);
    localStorage.setItem("studentName", user.displayName || "Student");

    alert("✅ Login successful!");
    window.location.href = "../student/dashboard.html";
  } catch (error) {
    console.error(error.code, error.message);
    alert("❌ " + error.message);
  }
});
