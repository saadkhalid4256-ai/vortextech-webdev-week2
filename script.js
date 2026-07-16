// ===== script.js =====
// Handles: contact form validation + submission, dark/light mode toggle

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
  initThemeToggle();
});

/* ---------------------------------------
   Contact Form Validation
--------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const successMessage = document.getElementById('successMessage');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Clear previous state before re-validating
    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);
    successMessage.textContent = '';

    let isValid = true;

    // Name: required
    if (nameInput.value.trim() === '') {
      showError(nameInput, nameError, 'Please enter your name.');
      isValid = false;
    }

    // Email: required + format check
    const emailValue = emailInput.value.trim();
    if (emailValue === '') {
      showError(emailInput, emailError, 'Please enter your email.');
      isValid = false;
    } else if (!emailPattern.test(emailValue)) {
      showError(emailInput, emailError, 'Please enter a valid email address.');
      isValid = false;
    }

    // Message: required
    if (messageInput.value.trim() === '') {
      showError(messageInput, messageError, 'Please enter a message.');
      isValid = false;
    }

    if (!isValid) return;

    // All fields valid — simulate submission without reloading the page
    successMessage.textContent = `Thanks, ${nameInput.value.trim()}! Your message has been sent.`;
    form.reset();
  });

  // Optional: clear a field's error as soon as the user starts fixing it
  [ [nameInput, nameError], [emailInput, emailError], [messageInput, messageError] ]
    .forEach(([input, errorEl]) => {
      input.addEventListener('input', () => clearError(input, errorEl));
    });
}

function showError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  inputEl.classList.add('invalid');
}

function clearError(inputEl, errorEl) {
  errorEl.textContent = '';
  inputEl.classList.remove('invalid');
}

/* ---------------------------------------
   Dark / Light Mode Toggle
--------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const toggleIcon = toggleBtn.querySelector('.toggle-icon');
  const toggleLabel = toggleBtn.querySelector('.toggle-label');

  // Respect a previously saved preference, falling back to system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const startDark = savedTheme ? savedTheme === 'dark' : prefersDark;

  setTheme(startDark);

  toggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-mode');
    setTheme(!isDark);
  });

  function setTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    toggleBtn.setAttribute('aria-pressed', String(dark));
    toggleIcon.textContent = dark ? '☀️' : '🌙';
    toggleLabel.textContent = dark ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }
}
