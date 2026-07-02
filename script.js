const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const STORAGE_KEY = 'sokcho-trip-2026-missions';
const missionInputs = [...document.querySelectorAll('#missionList input[type="checkbox"]')];

function loadMissions() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  missionInputs.forEach((input) => {
    input.checked = Boolean(saved[input.dataset.key]);
  });
}

function saveMissions() {
  const state = {};
  missionInputs.forEach((input) => {
    state[input.dataset.key] = input.checked;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

missionInputs.forEach((input) => input.addEventListener('change', saveMissions));

document.getElementById('resetMissions')?.addEventListener('click', () => {
  missionInputs.forEach((input) => { input.checked = false; });
  saveMissions();
});

loadMissions();
