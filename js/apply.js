// student/apply.js
import { db } from "../js/firebase-config.js";
import { addDoc, collection, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

// Get college ID from URL
const urlParams = new URLSearchParams(window.location.search);
const collegeId = urlParams.get("id");

const form = document.getElementById("applyForm");
const message = document.getElementById("message");

async function getCollegeName(id) {
  try {
    const docRef = doc(db, "colleges", id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? docSnap.data().name : "Unknown College";
  } catch (error) {
    console.error("Error fetching college name:", error);
    return "Unknown College";
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!collegeId) {
    message.textContent = "❌ No college selected.";
    message.className = "error";
    return;
  }

  try {
    const collegeName = await getCollegeName(collegeId);

    await addDoc(collection(db, "applications"), {
      studentName: name,
      studentEmail: email,
      collegeId: collegeId,
      collegeName: collegeName,
      status: "Pending",
      submittedAt: new Date(),
      score: 0 // default before aptitude test
    });

    // Save for aptitude test
    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("selectedCollegeId", collegeId);
    localStorage.setItem("selectedCollegeName", collegeName);

    // Redirect to aptitude test
    window.location.href = "../student/aptitude-test.html";
  } catch (error) {
    console.error("Error submitting application:", error);
    message.textContent = "⚠️ Failed to submit. Try again.";
    message.className = "error";
  }
});
