// js/college-registration.js
import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

const form = document.getElementById("registrationForm");
const successMsg = document.getElementById("successMsg");
const collegeNameHeading = document.getElementById("collegeName");

const collegeId = localStorage.getItem("selectedCollegeId");
const collegeName = localStorage.getItem("selectedCollegeName");

// 🟢 Display college name
if (collegeName) {
  collegeNameHeading.textContent = `Apply to ${collegeName}`;
} else {
  collegeNameHeading.textContent = "Apply to College";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const studentName = document.getElementById("studentName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const score = document.getElementById("score").value.trim();
  const course = document.getElementById("course").value.trim();

  if (!studentName || !email || !phone || !score || !course) {
    alert("Please fill all fields!");
    return;
  }

  try {
    await addDoc(collection(db, "applications"), {
      studentName,
      email,
      phone,
      score,
      course,
      collegeId,
      collegeName,
      submittedAt: serverTimestamp(),
    });

    successMsg.style.display = "block";
    form.reset();

    // ✅ Redirect to aptitude test after 2 seconds
    setTimeout(() => {
      window.location.href = "aptitude-test.html";
    }, 2000);
  } catch (error) {
    console.error("Error submitting application:", error);
    alert("Error submitting application. Check console for details.");
  }
});
