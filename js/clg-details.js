// student/clg-details.js
import { db } from "../js/firebase-config.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

const collegeDetailsContainer = document.getElementById("collegeDetails");

// Get the college ID from URL
const urlParams = new URLSearchParams(window.location.search);
const collegeId = urlParams.get("id");

async function loadCollegeDetails() {
  if (!collegeId) {
    collegeDetailsContainer.innerHTML = "<p>❌ No college selected.</p>";
    return;
  }

  try {
    const docRef = doc(db, "colleges", collegeId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      collegeDetailsContainer.innerHTML = "<p>⚠️ College not found.</p>";
      return;
    }

    const data = docSnap.data();

    collegeDetailsContainer.innerHTML = `
      <h1>${data.name}</h1>
      <p><strong>Location:</strong> ${data.location}</p>
      <p><strong>Type:</strong> ${data.type}</p>
      <p><strong>Ranking:</strong> ${data.ranking}</p>
      <p><strong>Placement:</strong> ${data.placement}</p>
      <p><strong>Scholarships:</strong> ${data.scholarships}</p>
      <p><strong>Eligibility:</strong> ${data.eligibility}</p>
      <p><strong>Rules & Regulations:</strong> ${data.rules || "Not specified"}</p>
      <a href="apply.html?id=${collegeId}" class="apply-btn">Apply to this College</a>
    `;
  } catch (error) {
    console.error("Error fetching college details:", error);
    collegeDetailsContainer.innerHTML = "<p>⚠️ Error loading details. Check console.</p>";
  }
}

loadCollegeDetails();
