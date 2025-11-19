// ✅ Import Firebase config (shared)
import { db } from "./firebase-config.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

const container = document.getElementById("applicationsContainer");

// 🟢 Load all colleges and show their student applications
async function loadApplications() {
  container.innerHTML = "<p>Loading applications...</p>";

  try {
    const snapshot = await getDocs(collection(db, "colleges"));

    if (snapshot.empty) {
      container.innerHTML = "<p>No colleges found in database.</p>";
      return;
    }

    container.innerHTML = "";

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const collegeName = data.name || data.collegename || "Unnamed College";
      const applicants = data.appliedStudents || [];

      const div = document.createElement("div");
      div.classList.add("college-block");

      let html = `
        <h3>${collegeName}</h3>
        <p><strong>Total Applications:</strong> ${applicants.length}</p>
      `;

      if (applicants.length > 0) {
        html += `
          <table class="app-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Email</th>
                <th>Applied On</th>
              </tr>
            </thead>
            <tbody>
              ${applicants
                .map(
                  (a) => `
                <tr>
                  <td>${a.name || "Unknown"}</td>
                  <td>${a.email || "-"}</td>
                  <td>${a.appliedAt ? new Date(a.appliedAt).toLocaleString() : "N/A"}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        `;
      } else {
        html += `<p>No applications yet.</p>`;
      }

      div.innerHTML = html;
      container.appendChild(div);
    });
  } catch (err) {
    console.error("Error loading applications:", err);
    container.innerHTML = "<p>⚠️ Failed to load applications.</p>";
  }
}

loadApplications();
