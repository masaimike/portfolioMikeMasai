// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// "Days since this page was born" — set the launch date to whenever you
// first publish this site, and it'll count up from there.
const LAUNCH_DATE = new Date('2026-08-25');
const uptimeEl = document.getElementById('uptime');

function updateUptime() {
  const now = new Date();
  const diffMs = now - LAUNCH_DATE;
  const days = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  uptimeEl.textContent = days;
}

updateUptime();
