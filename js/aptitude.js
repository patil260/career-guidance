// Demo aptitude test runner using localStorage demo_tests (created by admin).
// For production, load test from Firestore and post attempt to test_attempts.

document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('testForm');
  const submitBtn = document.getElementById('submitTest');
  if (!form || !submitBtn) return;

  const tests = JSON.parse(localStorage.getItem('demo_tests')||'[]');
  if (tests.length === 0){ form.innerHTML = '<p>No tests available (demo). Ask admin to create one.)</p>'; submitBtn.style.display='none'; return; }

  const test = tests[0];
  form.innerHTML = test.questions.map((q, i) => `
    <div class="card">
      <p><strong>Q${i+1}.</strong> ${q.q}</p>
      ${q.options.map((opt, idx)=>`<label><input type="radio" name="q${i}" value="${idx}"> ${opt}</label>`).join('')}
    </div>
  `).join('');

  submitBtn.addEventListener('click', () => {
    let score=0;
    test.questions.forEach((q, i) => {
      const els = document.getElementsByName('q'+i);
      let sel = -1;
      for (const r of els) if (r.checked) sel = Number(r.value);
      if (sel === q.correct) score += (q.marks||1);
    });
    // Save attempt to localStorage demo
    const attempts = JSON.parse(localStorage.getItem('demo_attempts')||'[]');
    attempts.push({id:Date.now(), testId: test.id, score, ts: new Date().toISOString()});
    localStorage.setItem('demo_attempts', JSON.stringify(attempts));
    alert('Test submitted (demo). Score: ' + score);
    location.href = 'test-complete.html?score=' + score;
  });
});
