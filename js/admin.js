// Import Firebase
import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

// DOM Elements
const addViewBtn = document.getElementById("addViewBtn");
const listViewBtn = document.getElementById("listViewBtn");
const addCollegeCard = document.getElementById("addCollegeCard");
const collegeListCard = document.getElementById("collegeListCard");
const collegeList = document.getElementById("collegeList");
const addCollegeBtn = document.getElementById("addCollegeBtn");

// Modal Elements
const modal = document.getElementById("collegeModal");
const modalName = document.getElementById("modalName");
const modalLocation = document.getElementById("modalLocation");
const modalType = document.getElementById("modalType");
const modalRanking = document.getElementById("modalRanking");
const modalPlacement = document.getElementById("modalPlacement");
const modalScholarships = document.getElementById("modalScholarships");
const modalEligibility = document.getElementById("modalEligibility");
const closeModal = document.getElementById("closeModal");

// Logout (optional)
document.getElementById("logoutBtn").addEventListener("click", () => {
  window.location.href = "../index.html";
});

// 🟩 Toggle between Add College / View Colleges
addViewBtn.addEventListener("click", () => {
  addCollegeCard.style.display = "block";
  collegeListCard.style.display = "none";
  addViewBtn.classList.add("active");
  listViewBtn.classList.remove("active");
});

listViewBtn.addEventListener("click", async () => {
  addCollegeCard.style.display = "none";
  collegeListCard.style.display = "block";
  listViewBtn.classList.add("active");
  addViewBtn.classList.remove("active");
  await loadColleges();
});

// 🟦 Add College to Firestore
addCollegeBtn.addEventListener("click", async () => {
  const collegeName = document.getElementById("collegeName").value.trim();
  const location = document.getElementById("location").value.trim();
  const type = document.getElementById("type").value.trim();
  const ranking = document.getElementById("ranking").value.trim();
  const placement = document.getElementById("placement").value.trim();
  const scholarships = document.getElementById("scholarships").value.trim();
  const eligibility = document.getElementById("eligibility").value.trim();

  if (!collegeName || !location || !type || !ranking) {
    alert("Please fill in all required fields!");
    return;
  }

  try {
    await addDoc(collection(db, "colleges"), {
      collegeName, // ✅ use same field name everywhere
      location,
      type,
      ranking,
      placement,
      scholarships,
      eligibility,
      createdAt: new Date().toISOString()
    });

    alert("✅ College added successfully!");
    document.getElementById("collegeName").value = "";
    document.getElementById("location").value = "";
    document.getElementById("type").value = "";
    document.getElementById("ranking").value = "";
    document.getElementById("placement").value = "";
    document.getElementById("scholarships").value = "";
    document.getElementById("eligibility").value = "";
  } catch (error) {
    console.error("Error adding college: ", error);
    alert("❌ Error adding college. Check console.");
  }
});

// 🟨 Load Colleges from Firestore
async function loadColleges() {
  collegeList.innerHTML = "Loading colleges...";
  try {
    const querySnapshot = await getDocs(collection(db, "colleges"));
    if (querySnapshot.empty) {
      collegeList.innerHTML = "<p>No colleges found.</p>";
      return;
    }

    collegeList.innerHTML = "";
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const collegeTitle = data.collegeName || data.name || "Unnamed College"; // ✅ fix here

      const div = document.createElement("div");
      div.classList.add("college-card");
      div.innerHTML = `
        <h3>${collegeTitle}</h3>
        <p>${data.location || "Unknown"} | ${data.type || "N/A"}</p>
        <p>Rank: ${data.ranking || "-"}</p>
        <p>Placement: ${data.placement || "-"}</p>
      `;
      div.addEventListener("click", () => showModal(data));
      collegeList.appendChild(div);
    });
  } catch (error) {
    console.error("Error loading colleges:", error);
    collegeList.innerHTML = `<p style="color:red;">Error loading colleges.</p>`;
  }
}

// 🟥 Show College Modal
function showModal(data) {
  modalName.textContent = data.collegeName || data.name || "";
  modalLocation.textContent = data.location || "";
  modalType.textContent = data.type || "";
  modalRanking.textContent = data.ranking || "";
  modalPlacement.textContent = data.placement || "";
  modalScholarships.textContent = data.scholarships || "";
  modalEligibility.textContent = data.eligibility || "";

  modal.style.display = "flex";
}

// 🟦 Close Modal
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.onclick = (event) => {
  if (event.target === modal) modal.style.display = "none";
};

// ✅ Default view: Add College
addCollegeCard.style.display = "block";
collegeListCard.style.display = "none";
