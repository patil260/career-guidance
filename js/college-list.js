// js/college-list.js
import { db } from "./firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";


const collegeListContainer = document.getElementById("collegeContainer");

async function loadColleges() {
  collegeListContainer.innerHTML = "<p>Loading colleges...</p>";

  try {
    const snapshot = await getDocs(collection(db, "colleges"));
    if (snapshot.empty) {
      collegeListContainer.innerHTML = "<p>No colleges available yet.</p>";
      return;
    }

    collegeListContainer.innerHTML = ""; // Clear loading message

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const id = docSnap.id; // ✅ Auto-generated Firestore ID

      const div = document.createElement("div");
      div.classList.add("college-card");

      div.innerHTML = `
        <h3>${data.name}</h3>
        <p><strong>Location:</strong> ${data.location}</p>
        <p><strong>Type:</strong> ${data.type}</p>
        <p><strong>Ranking:</strong> ${data.ranking}</p>
        <p><strong>Eligibility:</strong> ${data.eligibility}</p>
        <p><strong>Scholarships:</strong> ${data.scholarships}</p>
        <a href="clg-details.html?id=${id}" class="view-btn">View Details</a>
      `;

      collegeListContainer.appendChild(div);
    });
  } catch (error) {
    console.error("Error loading colleges:", error);
    collegeListContainer.innerHTML = "<p>⚠️ Error loading colleges. Check console.</p>";
  }
}

loadColleges();
