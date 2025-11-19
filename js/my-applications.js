// ===============================
// my-applications.js
// ===============================

// ✅ Import Firebase
import { db } from "./firebase-config.js";

import {
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

// ✅ Initialize Firebase Auth
const auth = getAuth();

// ✅ HTML container
const applicationsList = document.getElementById("applicationsList");

// ✅ Function to load applications of logged-in student
async function loadApplications(userEmail) {
  try {
    const q = query(
      collection(db, "applications"),
      where("studentEmail", "==", userEmail)
    );

    const querySnapshot = await getDocs(q);

    applicationsList.innerHTML = ""; // Clear before loading

    if (querySnapshot.empty) {
      applicationsList.innerHTML = `<p style="text-align:center; color:#888;">No applications found.</p>`;
      return;
    }

    querySnapshot.forEach((doc) => {
      const app = doc.data();

      const card = document.createElement("div");
      card.classList.add("application-card");

      card.innerHTML = `
        <h3>${app.collegeName}</h3>
        <p><strong>Status:</strong> <span class="status">${app.status}</span></p>
        <p><strong>Score:</strong> ${app.score ?? "N/A"}</p>
        <p><strong>Submitted At:</strong> ${app.submittedAt ? new Date(app.submittedAt.toDate()).toLocaleString() : "N/A"}</p>
      `;

      applicationsList.appendChild(card);
    });

  } catch (error) {
    console.error("Error loading applications:", error);
    applicationsList.innerHTML = `<p style="color:red; text-align:center;">⚠️ Error loading applications</p>`;
  }
}

// ✅ Listen for authentication state
onAuthStateChanged(auth, (user) => {
  if (user) {
    loadApplications(user.email);
  } else {
    applicationsList.innerHTML = `<p style="text-align:center; color:#888;">Please log in to view your applications.</p>`;
  }
});
