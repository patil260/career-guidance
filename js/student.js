// Demo student JS: loads sample data from /data/sample-colleges.json (if present)
// and displays cards. Integrate with Firestore to load real data.

async function fetchJSON(path){
  try{
    const r = await fetch(path);
    if (!r.ok) throw new Error('no data');
    return await r.json();
  }catch(e){ return null; }
}

async function renderColleges(){
  const list = document.getElementById('collegeList');
  if (!list) return;
  const data = await fetchJSON('../data/sample-colleges.json') || [];
  list.innerHTML = data.map(col => `
    <div class="card">
      <h3>${col.name}</h3>
      <p><small>${col.country}</small></p>
      <p>Min CGPA: ${col.minCgpa ?? 'N/A'}</p>
      <a class="btn" href="college.html?id=${col.id}">View</a>
    </div>
  `).join('\n');
}

document.addEventListener('DOMContentLoaded', () => {
  renderColleges();

  const applyFilter = document.getElementById('applyFilter');
  if (applyFilter){
    applyFilter.addEventListener('click', () => {
      // demo: just re-render (filtration to implement)
      renderColleges();
      alert('Filter applied (demo). Implement filtering logic to query Firestore.');
    });
  }

  // Profile form save (if present)
  const profileForm = document.getElementById('profileForm');
  if (profileForm){
    profileForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const cgpa = document.getElementById('cgpa').value;
      const user = JSON.parse(sessionStorage.getItem('user')||'{}');
      user.name = name; user.cgpa = cgpa;
      sessionStorage.setItem('user', JSON.stringify(user));
      alert('Profile saved (demo). For production, save to Firestore.');
    });
  }
});

// Simple logout function used by index pages
function logout(){
  sessionStorage.removeItem('loggedIn');
  sessionStorage.removeItem('user');
  location.href = '../index.html';
}
