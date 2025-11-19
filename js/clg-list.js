// ✅ Import Firebase
import { db } from "../js/firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

const collegeList = document.getElementById("collegeList");
const searchInput = document.getElementById("searchInput");

let allColleges = []; // store all colleges for filtering

// ✅ Load all colleges from Firebase
async function loadColleges() {
  try {
    const snapshot = await getDocs(collection(db, "colleges"));
    allColleges = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    displayColleges(allColleges);
  } catch (error) {
    console.error("Error loading colleges:", error);
    collegeList.innerHTML = "<p>⚠️ Failed to load colleges.</p>";
  }
}

// ✅ Display colleges
function displayColleges(colleges) {
  collegeList.innerHTML = "";

  if (colleges.length === 0) {
    collegeList.innerHTML = "<p>No colleges found.</p>";
    return;
  }

  colleges.forEach(data => {
    const card = document.createElement("div");
    card.classList.add("college-card");

    card.innerHTML = `
      <h3>${data.collegeName || data.title || data.name || "Unnamed College"}</h3>
      <p><strong>Country:</strong> ${data.country || "India"}</p>
      <p><strong>Ranking:</strong> ${data.ranking || "N/A"}</p>
      <p><strong>Placement:</strong> ${data.placement || "N/A"}</p>
      <p><strong>Scholarships:</strong> ${data.scholarships || "N/A"}</p>
      <p><strong>Eligibility:</strong> ${data.eligibility || "N/A"}</p>
      <button class="apply-btn" data-id="${data.id}" data-name="${data.name || data.collegeName}">Apply</button>
    `;

    collegeList.appendChild(card);
  });

  // 🎯 Handle "Apply" clicks
  document.querySelectorAll(".apply-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const collegeId = e.target.getAttribute("data-id");
      const collegeName = e.target.getAttribute("data-name");

      // ✅ Save selected college in localStorage for the aptitude test
      localStorage.setItem("selectedCollegeId", collegeId);
      localStorage.setItem("selectedCollegeName", collegeName);

      // ✅ Redirect directly to aptitude test page
      window.location.href = "../student/aptitude-test.html";
    });
  });
}

// 🔍 Filter by name (live search)
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = allColleges.filter(clg =>
    clg.name?.toLowerCase().includes(query)
  );
  displayColleges(filtered);
});

// ✅ Load on page start
loadColleges();
