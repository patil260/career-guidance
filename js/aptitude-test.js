// ===============================
// aptitude-test.js
// ===============================
import { db } from "../js/firebase-config.js";
import {
  collection,
  getDocs,
  query,
  where,
  updateDoc,
  addDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

// ✅ Elements
const quizContainer = document.getElementById("questionsContainer");
const submitBtn = document.getElementById("submitTestBtn");

let questions = [];
let selectedCollege = localStorage.getItem("selectedCollegeName"); // ✅ FIXED
let currentUserEmail = null;

// ✅ Load logged-in user
const auth = getAuth();
auth.onAuthStateChanged((user) => {
  if (user) {
    currentUserEmail = user.email;
    console.log("✅ Logged in user:", currentUserEmail);
    loadQuestions();
  } else {
    alert("Please log in first!");
    window.location.href = "../auth/login.html";
  }
});

// ✅ Fetch questions from Firestore
async function loadQuestions() {
  const querySnapshot = await getDocs(collection(db, "questions"));
  questions = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  renderQuestions();
}

// ✅ Render questions
function renderQuestions() {
  quizContainer.innerHTML = "";

  questions.forEach((q, index) => {
    const optionsHTML = q.options
      .map(
        (opt) => `
        <label>
          <input type="radio" name="q${index}" value="${opt}" />
          ${opt}
        </label><br>`
      )
      .join("");

    quizContainer.innerHTML += `
      <div class="question-box">
        <p><b>Q${index + 1}:</b> ${q.question}</p>
        ${optionsHTML}
      </div>
      <hr>
    `;
  });
}

// ✅ Handle test submission
submitBtn.addEventListener("click", async () => {
  submitBtn.disabled = true;
  let score = 0;

  questions.forEach((q, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && Number(selected.value) === Number(q.correctAnswer)) {
      score++;
    }
  });

  const total = questions.length;

  quizContainer.innerHTML = `
    <div class="result-box" style="text-align:center; margin-top:30px;">
      <h2>Your Score: ${score}/${total}</h2>
      <p>✅ Your result has been saved to My Applications.</p>
      <button id="homeBtn" class="home-btn">🏠 Back to Home</button>
    </div>
  `;

  console.log("📤 Saving application result:", {
    studentEmail: currentUserEmail,
    collegeName: selectedCollege,
    score: `${score}/${total}`,
  });

  // ✅ Save / update Firestore
  if (currentUserEmail && selectedCollege) {
    const applicationsRef = collection(db, "applications");
    const q = query(
      applicationsRef,
      where("studentEmail", "==", currentUserEmail),
      where("collegeName", "==", selectedCollege)
    );
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      const appDoc = querySnapshot.docs[0];
      const appRef = doc(db, "applications", appDoc.id);
      await updateDoc(appRef, {
        score: `${score}/${total}`,
        status: "Completed",
        submittedAt: new Date(),
      });
      console.log("✅ Application updated successfully!");
    } else {
      await addDoc(applicationsRef, {
        studentEmail: currentUserEmail,
        collegeName: selectedCollege,
        score: `${score}/${total}`,
        status: "Completed",
        submittedAt: new Date(),
      });
      console.log("✅ New application created successfully!");
    }
  } else {
    console.error("⚠️ Missing email or college info. Data not saved.");
  }

  document.getElementById("homeBtn").addEventListener("click", () => {
    window.location.href = "dashboard.html";
  });
});
