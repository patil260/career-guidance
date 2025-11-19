import { db } from "../js/firebase-config.js";
import {
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

const applicationsContainer = document.getElementById("applicationsContainer");
const auth = getAuth();

auth.onAuthStateChanged(async (user) => {
  if (!user) {
    window.location.href = "../auth/login.html";
    return;
  }

  const q = query(collection(db, "applications"), where("studentEmail", "==", user.email));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    applicationsContainer.innerHTML = `
      <div class="empty-box">
        <p>No applications yet. Take an aptitude test to get started!</p>
      </div>`;
    return;
  }

  applicationsContainer.innerHTML = "";
  querySnapshot.forEach((doc) => {
    const app = doc.data();
    const date = app.submittedAt?.toDate
      ? app.submittedAt.toDate().toLocaleString()
      : new Date(app.submittedAt).toLocaleString();

    const card = document.createElement("div");
    card.classList.add("application-card");
    card.innerHTML = `
      <h3>${app.collegeName}</h3>
      <p><b>Score:</b> ${app.score}</p>
      <p><b>Date:</b> ${date}</p>
    `;
    applicationsContainer.appendChild(card);
  });
});
