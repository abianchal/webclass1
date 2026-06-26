const countdownElement = document.getElementById('countdown');
const themeToggle = document.getElementById('theme-toggle');
const visitorCount = document.getElementById('visitor-count');
const contactForm = document.getElementById('contact-form');
const eventDate = new Date('July 17, 2026 08:00:00');

function updateCountdown() {
  const now = new Date();
  const diff = eventDate - now;
  if (diff <= 0) {
    countdownElement.textContent = 'Event is live now!';
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  countdownElement.textContent = `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
}

function setTheme(theme) {
  document.body.classList.toggle('dark-mode', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? 'Light' : 'Dark';
  localStorage.setItem('techfeast-theme', theme);
}

function loadTheme() {
  const savedTheme = localStorage.getItem('techfeast-theme');
  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    setTheme('dark');
  }
}

function initVisitorCounter() {
  const savedCount = Number(localStorage.getItem('techfeast-visitors')) || 2123;
  const newCount = savedCount + 1;
  localStorage.setItem('techfeast-visitors', newCount);
  visitorCount.textContent = newCount.toLocaleString();
}

function validateForm(event) {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const phone = formData.get('phone').trim();
  const message = formData.get('message').trim();

  if (!name || !email || !phone || !message) {
    alert('Please complete all fields before sending your message.');
    return;
  }
  alert('Thank you, ' + name + '! Your message has been submitted.');
  contactForm.reset();
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

contactForm.addEventListener('submit', validateForm);

loadTheme();
initVisitorCounter();
updateCountdown();
setInterval(updateCountdown, 1000);
