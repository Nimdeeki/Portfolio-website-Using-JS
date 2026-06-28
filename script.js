// ============================================================
//  script.js  —  Nim Deeki Sherpa Portfolio
//  Week 3 JavaScript Internship — Developers Arena
//
//  Features:
//   1. Dark Mode Toggle  (with localStorage)
//   2. Image Gallery Lightbox
//   3. Interactive Skills List  (with localStorage)
//   4. Contact Form Validation  (with real-time feedback)
//   5. Show / Hide About section
//   6. Greeting message by time of day
//   7. Character counter for message field
//   8. Welcome button (footer)
// ============================================================


// ── 1. GREETING BY TIME OF DAY ──────────────────────────────

function setGreeting() {
  const hour = new Date().getHours();
  let msg = '';

  if (hour >= 5 && hour < 12)       msg = ' Good Morning! Welcome to my Portfolio';
  else if (hour >= 12 && hour < 17) msg = ' Good Afternoon! Welcome to my Portfolio';
  else if (hour >= 17 && hour < 21) msg = ' Good Evening! Welcome to my Portfolio';
  else                               msg = ' Good Night! Welcome to my Portfolio';

  const el = document.getElementById('greeting');
  if (el) el.textContent = msg;
}


// ── 2. DARK MODE TOGGLE ─────────────────────────────────────

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');

  localStorage.setItem('darkMode', isDark);

  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = isDark ? ' Light Mode' : '🌙 Dark Mode';
}

function loadDarkMode() {
  const saved = localStorage.getItem('darkMode');
  if (saved === 'true') {
    document.body.classList.add('dark-mode');
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = ' Light Mode';
  }
}


// ── 3. SHOW / HIDE ABOUT SECTION ────────────────────────────

function toggleAbout() {
  const content = document.getElementById('aboutContent');
  const btn     = document.getElementById('aboutBtn');
  if (!content) return;

  if (content.style.display === 'none') {
    content.style.display = 'block';
    btn.textContent = 'Hide About Me';
  } else {
    content.style.display = 'none';
    btn.textContent = 'Show About Me';
  }
}


// ── 4. SKILLS LIST ──────────────────────────────────────────

function addSkill() {
  const input = document.getElementById('skill-input');
  const name  = input.value.trim();

  if (name === '') {
    showSkillMsg('Please type a skill name first!', 'error');
    input.focus();
    return;
  }

  const existing = Array.from(document.querySelectorAll('#skills-list li'))
    .map(function(li) { return li.firstChild.textContent.trim().toLowerCase(); });

  if (existing.includes(name.toLowerCase())) {
    showSkillMsg('That skill is already in your list!', 'error');
    input.value = '';
    input.focus();
    return;
  }

  appendSkillItem(name);
  saveSkills();
  showSkillMsg('✅ "' + name + '" added!', 'success');
  input.value = '';
  input.focus();
}

function appendSkillItem(name) {
  const li  = document.createElement('li');
  const txt = document.createTextNode(name + ' ');
  const btn = document.createElement('button');

  btn.textContent = '✕';
  btn.className   = 'remove-skill';
  btn.title       = 'Remove';
  btn.onclick     = function() { removeSkill(btn); };

  li.appendChild(txt);
  li.appendChild(btn);
  document.getElementById('skills-list').appendChild(li);
}

function removeSkill(btn) {
  btn.parentElement.remove();
  saveSkills();
  showSkillMsg('Skill removed.', 'success');
}

function saveSkills() {
  const items = document.querySelectorAll('#skills-list li');
  const skills = Array.from(items).map(function(li) {
    return li.firstChild.textContent.trim();
  });
  localStorage.setItem('portfolioSkills', JSON.stringify(skills));
}

function loadSkills() {
  const saved = localStorage.getItem('portfolioSkills');
  if (!saved) return;

  const skills = JSON.parse(saved);
  const list = document.getElementById('skills-list');
  list.innerHTML = '';
  skills.forEach(function(name) { appendSkillItem(name); });
}

function showSkillMsg(text, type) {
  const el = document.getElementById('skill-msg');
  if (!el) return;
  el.textContent = text;
  el.className   = type;
  setTimeout(function() { el.textContent = ''; el.className = ''; }, 3000);
}


// ── 5. IMAGE GALLERY LIGHTBOX ────────────────────────────────

function openGallery(src, caption) {
  const overlay = document.getElementById('gallery-overlay');
  const bigImg  = document.getElementById('gallery-big-img');
  const cap     = document.getElementById('gallery-caption');

  bigImg.src            = src;
  cap.textContent       = caption || '';
  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  document.getElementById('gallery-overlay').style.display = 'none';
  document.body.style.overflow = '';
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('gallery-overlay')) {
    closeGallery();
  }
}


// ── 6. CONTACT FORM VALIDATION ──────────────────────────────

function validateForm(event) {
  event.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  setFieldError('name-error', '');
  setFieldError('email-error', '');
  setFieldError('message-error', '');
  document.getElementById('error').textContent   = '';
  document.getElementById('success').textContent = '';

  let valid = true;

  if (name === '') {
    setFieldError('name-error', '⚠️ Name is required.');
    valid = false;
  }

  if (email === '') {
    setFieldError('email-error', '⚠️ Email is required.');
    valid = false;
  } else if (!email.includes('@') || !email.includes('.')) {
    setFieldError('email-error', '⚠️ Please enter a valid email address.');
    valid = false;
  }

  if (message === '') {
    setFieldError('message-error', '⚠️ Message is required.');
    valid = false;
  } else if (message.length < 10) {
    setFieldError('message-error', '⚠️ Message must be at least 10 characters.');
    valid = false;
  }

  if (valid) {
    document.getElementById('success').textContent =
      '✅ Message sent successfully! I will get back to you soon.';
    document.getElementById('contactForm').reset();
    document.getElementById('counter').textContent = '0';
  } else {
    document.getElementById('error').textContent = '❌ Please fix the errors above.';
  }
}

function setFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function initCharCounter() {
  const textarea = document.getElementById('message');
  const counter  = document.getElementById('counter');
  if (!textarea || !counter) return;

  textarea.addEventListener('input', function() {
    const len = this.value.length;
    counter.textContent = len;
    counter.style.color = len < 10 && len > 0 ? '#dc2626' : '#2563eb';
  });
}

function initEmailValidation() {
  const emailInput = document.getElementById('email');
  if (!emailInput) return;

  emailInput.addEventListener('input', function() {
    const val = this.value.trim();
    if (val.length > 0 && (!val.includes('@') || !val.includes('.'))) {
      setFieldError('email-error', '⚠️ Please enter a valid email.');
    } else {
      setFieldError('email-error', '');
    }
  });
}


// ── 7. WELCOME BUTTON ───────────────────────────────────────

function handleWelcome() {
  const messages = [
    '👋 Thanks for visiting my portfolio!',
    '😊 I hope you enjoyed exploring my work!',
    '🚀 Feel free to reach out via the contact form!',
    '⭐ Don\'t forget to check out my GitHub!'
  ];
  const random = messages[Math.floor(Math.random() * messages.length)];
  alert(random);
}


// ── 8. KEYBOARD SHORTCUTS ───────────────────────────────────

function initKeyboard() {
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'Enter' && document.activeElement.id === 'skill-input') addSkill();
  });
}


// ── INIT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function() {
  setGreeting();
  loadDarkMode();
  loadSkills();
  initCharCounter();
  initEmailValidation();
  initKeyboard();
});