// location.js

document.getElementById("indiaBtn").addEventListener("click", () => {
  localStorage.setItem("selectedLocation", "India");
  window.location.href = "college-list.html";
});

document.getElementById("abroadBtn").addEventListener("click", () => {
  localStorage.setItem("selectedLocation", "Abroad");
  window.location.href = "college-list.html";
});
