import { getAuth, createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";
import { app } from "./firebase-config.js";

const auth = getAuth(app);
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name")?.value?.trim() || "Student";
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    await createUserWithEmailAndPassword(auth, email, password);

    // ✅ Save details locally for later (Aptitude Test / Dashboard use)
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("studentName", name);

    alert("✅ Account created successfully! Please log in.");
    window.location.href = "login.html";
  } catch (error) {
    console.error(error.code, error.message);
    alert("❌ " + error.message);
  }
});
