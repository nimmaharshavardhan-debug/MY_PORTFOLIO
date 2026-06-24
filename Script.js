/* ============================================================
   NRT Portfolio — script.js
   ============================================================ */

/* ─── Config ─── */
const CONFIG = {
  GITHUB_USERNAME: 'nrthoufiq-bit',
  FORMSPREE_ID: 'YOUR_FORMSPREE_ID', // Replace with your Formspree form ID
  TYPING_STRINGS: [
    'Java Full Stack Developer',
    'Backend Engineer',
    'Python Developer',
    'Problem Solver',
    'Open Source Enthusiast',
  ],
  TYPING_SPEED: 90,
  ERASE_SPEED: 50,
  PAUSE: 1800,
};

/* ─── DOM Ready ─── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initParticles();
  initNavbar();
  initTheme();
  initTypingEffect();
  initScrollAnimations();
  initSkillBars();
  initGitHub();
  initContactForm();
  initBackToTop();
  initSmoothScroll();
});

/* ─── Loader ─── */
function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      triggerAOS();
    }, 1600);
  });
  document.body.style.overflow = 'hidden';
}

/* ─── Particle Canvas ─── */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    };
  }

  for (let i = 0; i < 90; i++) particles.push(createParticle());

  const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light';

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark()
        ? `rgba(108,99,255,${p.alpha})`
        : `rgba(79,70,229,${p.alpha * 0.6})`;
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = isDark()
            ? `rgba(108,99,255,${0.08 * (1 - dist / 120)})`
            : `rgba(79,70,229,${0.05 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ─── Navbar ─── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const links = navLinks.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
    updateBackToTop();
  });

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
}

/* ─── Theme Toggle ─── */
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  setTheme(saved);

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
}

/* ─── Typing Effect ─── */
function initTypingEffect() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  let strIndex = 0, charIndex = 0, isErasing = false;

  function type() {
    const current = CONFIG.TYPING_STRINGS[strIndex];
    el.textContent = isErasing
      ? current.substring(0, charIndex--)
      : current.substring(0, charIndex++);

    let delay = isErasing ? CONFIG.ERASE_SPEED : CONFIG.TYPING_SPEED;

    if (!isErasing && charIndex === current.length + 1) {
      delay = CONFIG.PAUSE;
      isErasing = true;
    } else if (isErasing && charIndex === 0) {
      isErasing = false;
      strIndex = (strIndex + 1) % CONFIG.TYPING_STRINGS.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();
}

/* ─── Smooth Scroll ─── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = document.getElementById('navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─── AOS (Scroll Animations) ─── */
function initScrollAnimations() {
  window.addEventListener('scroll', triggerAOS, { passive: true });
}

function triggerAOS() {
  const elements = document.querySelectorAll('[data-aos]:not(.aos-animate)');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    const delay = parseInt(el.getAttribute('data-delay') || 0);
    if (rect.top < window.innerHeight - 60) {
      setTimeout(() => el.classList.add('aos-animate'), delay);
    }
  });
}

/* ─── Skill Bars ─── */
function initSkillBars() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          const w = bar.getAttribute('data-width');
          setTimeout(() => { bar.style.width = w + '%'; }, 200);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const skillsSection = document.getElementById('skills');
  if (skillsSection) observer.observe(skillsSection);
}

/* ─── GitHub API ─── */
async function initGitHub() {
  const username = CONFIG.GITHUB_USERNAME;
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`),
    ]);

    if (!userRes.ok) throw new Error('GitHub API error');

    const user = await userRes.json();
    const repos = await reposRes.json();

    // Update profile
    const ghName = document.getElementById('gh-name');
    const ghBio = document.getElementById('gh-bio');
    const ghAvatar = document.getElementById('gh-avatar');
    const ghRepos = document.getElementById('gh-repos');
    const ghFollowers = document.getElementById('gh-followers');
    const ghFollowing = document.getElementById('gh-following');

    if (ghName) ghName.textContent = user.name || user.login;
    if (ghBio) ghBio.textContent = user.bio || 'Java Full Stack Developer | B.Tech CSE at MTIET';
    if (ghAvatar) { ghAvatar.src = user.avatar_url; ghAvatar.alt = user.login; }
    if (ghRepos) animateCounter(ghRepos, user.public_repos);
    if (ghFollowers) animateCounter(ghFollowers, user.followers);
    if (ghFollowing) animateCounter(ghFollowing, user.following);

    // Repos list
    renderRepos(repos);

    // Languages
    if (repos.length > 0) {
      const langCount = {};
      repos.forEach(r => { if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1; });
      renderLanguages(langCount);
    }
  } catch (err) {
    console.warn('GitHub API unavailable:', err.message);
    // Fallback values
    const ghBio = document.getElementById('gh-bio');
    if (ghBio) ghBio.textContent = 'Java Full Stack Developer | B.Tech CSE at MTIET';
    const reposList = document.getElementById('gh-repos-list');
    if (reposList) reposList.innerHTML = '<p class="loading-text">Connect to internet to load live GitHub data.</p>';
    animateCounter(document.getElementById('gh-repos'), 0);
    animateCounter(document.getElementById('gh-followers'), 0);
    animateCounter(document.getElementById('gh-following'), 0);
  }
}

function renderRepos(repos) {
  const list = document.getElementById('gh-repos-list');
  if (!list) return;
  if (!repos || repos.length === 0) {
    list.innerHTML = '<p class="loading-text">No repositories found.</p>';
    return;
  }
  list.innerHTML = repos.slice(0, 6).map(repo => `
    <a href="${repo.html_url}" target="_blank" rel="noopener" class="repo-item">
      <div class="repo-name"><i class="fas fa-book-open"></i> ${repo.name}</div>
      ${repo.description ? `<div class="repo-desc">${repo.description.substring(0, 60)}${repo.description.length > 60 ? '...' : ''}</div>` : ''}
      <div class="repo-meta">
        ${repo.language ? `<span><i class="fas fa-circle" style="color:${langColor(repo.language)};font-size:.6rem"></i> ${repo.language}</span>` : ''}
        <span><i class="fas fa-star"></i> ${repo.stargazers_count}</span>
        <span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>
      </div>
    </a>
  `).join('');
}

function renderLanguages(langCount) {
  const container = document.getElementById('gh-languages');
  const note = document.getElementById('lang-note');
  if (!container) return;

  const total = Object.values(langCount).reduce((a, b) => a + b, 0);
  const sorted = Object.entries(langCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const colors = { Java: '#b07219', Python: '#3572A5', HTML: '#e34c26', CSS: '#563d7c', JavaScript: '#f1e05a', C: '#555555' };

  container.innerHTML = sorted.map(([lang, count]) => {
    const pct = Math.round((count / total) * 100);
    const color = colors[lang] || '#6c63ff';
    return `
      <div class="lang-item">
        <span>${lang}</span>
        <div class="lang-bar"><div class="lang-fill" style="width:${pct}%;background:${color}"></div></div>
        <span>${pct}%</span>
      </div>`;
  }).join('');

  if (note) note.textContent = 'Live data from GitHub API.';
}

function langColor(lang) {
  const map = { Java: '#b07219', Python: '#3572A5', HTML: '#e34c26', CSS: '#563d7c', JavaScript: '#f1e05a', C: '#555555' };
  return map[lang] || '#6c63ff';
}

function animateCounter(el, target) {
  if (!el) return;
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 40);
}

/* ─── Contact Form ─── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validateForm()) return;

    const btn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnLoading = document.getElementById('btn-loading');
    const successMsg = document.getElementById('form-success');

    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    btn.disabled = true;

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
    };

    try {
      if (CONFIG.FORMSPREE_ID !== 'YOUR_FORMSPREE_ID') {
        // Real Formspree submission
        const res = await fetch(`https://formspree.io/f/${CONFIG.FORMSPREE_ID}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error('Formspree error');
      } else {
        // Demo mode — simulate success
        await new Promise(r => setTimeout(r, 1500));
      }
      successMsg.classList.add('show');
      form.reset();
      setTimeout(() => successMsg.classList.remove('show'), 6000);
    } catch (err) {
      alert('Failed to send message. Please email me directly at reddythoufiq30@gmail.com');
    } finally {
      btnText.style.display = 'inline-flex';
      btnLoading.style.display = 'none';
      btn.disabled = false;
    }
  });
}

function validateForm() {
  let valid = true;

  const fields = [
    { id: 'name', errorId: 'name-error', validate: v => v.trim().length >= 2, msg: 'Name must be at least 2 characters.' },
    { id: 'email', errorId: 'email-error', validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email address.' },
    { id: 'subject', errorId: 'subject-error', validate: v => v.trim().length >= 3, msg: 'Subject must be at least 3 characters.' },
    { id: 'message', errorId: 'message-error', validate: v => v.trim().length >= 10, msg: 'Message must be at least 10 characters.' },
  ];

  fields.forEach(({ id, errorId, validate, msg }) => {
    const input = document.getElementById(id);
    const error = document.getElementById(errorId);
    const wrapper = input.closest('.input-wrapper');
    if (!input) return;
    if (!validate(input.value)) {
      if (error) error.textContent = msg;
      if (wrapper) wrapper.classList.add('error');
      valid = false;
    } else {
      if (error) error.textContent = '';
      if (wrapper) wrapper.classList.remove('error');
    }
    input.addEventListener('input', () => {
      if (validate(input.value)) {
        if (error) error.textContent = '';
        if (wrapper) wrapper.classList.remove('error');
      }
    }, { once: false });
  });

  return valid;
}

/* ─── Back to Top ─── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function updateBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 400);
}