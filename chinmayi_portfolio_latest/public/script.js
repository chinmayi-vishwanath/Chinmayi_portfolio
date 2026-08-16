/* ==========================================================================
   Chinmayi V V Portfolio - Interactive JavaScript Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Initialize Canvas Neural Background
  initParticleCanvas();

  // Initialize Theme Switcher
  initThemeToggle();

  // Load API Data (Skills, Projects)
  fetchSkillsData();
  fetchProjectsData();

  // Initialize Form Handler
  initContactForm();

  // Initialize Modal Handler
  initModal();

  // ScrollSpy Navbar Highlights
  initScrollSpy();
});

/* --------------------------------------------------------------------------
   1. Interactive 5G / Neural Node Particle Background Canvas
   -------------------------------------------------------------------------- */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 18), 75);

  const mouse = { x: null, y: null, radius: 150 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 2 + 1.5;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'light' ? 'rgba(2, 132, 199, 0.6)' : 'rgba(0, 240, 255, 0.7)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const lineColor = isLight ? 'rgba(2, 132, 199,' : 'rgba(0, 240, 255,';

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          const alpha = 1 - (dist / 130);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `${lineColor} ${alpha * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Connect to mouse cursor
      if (mouse.x && mouse.y) {
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mdist < mouse.radius) {
          const malpha = 1 - (mdist / mouse.radius);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `${lineColor} ${malpha * 0.4})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   2. Dark / Light Theme Toggle Switcher
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('chinmayi_portfolio_theme') || 'dark';
  setTheme(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('chinmayi_portfolio_theme', theme);

    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
  }
}

/* --------------------------------------------------------------------------
   3. Fetch & Render Skills Matrix from API
   -------------------------------------------------------------------------- */
let globalSkillsData = null;

async function fetchSkillsData() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  try {
    const response = await fetch('/api/skills');
    const json = await response.json();

    if (json.success) {
      globalSkillsData = json.data;
      renderSkills('all');
      setupSkillTabs();
    }
  } catch (err) {
    console.error("Error fetching skills API:", err);
    // Fallback static rendering if backend unavailable
    renderSkillsFallback();
  }
}

function setupSkillTabs() {
  const tabs = document.querySelectorAll('.skills-tabs .tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabs.forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      const cat = e.target.getAttribute('data-category');
      renderSkills(cat);
    });
  });
}

function renderSkills(category) {
  const container = document.getElementById('skills-grid');
  if (!container || !globalSkillsData) return;

  let list = [];
  if (category === 'all') {
    list = [
      ...globalSkillsData.wireless,
      ...globalSkillsData.aiml,
      ...globalSkillsData.fullstack,
      ...globalSkillsData.tools
    ];
  } else if (globalSkillsData[category]) {
    list = globalSkillsData[category];
  }

  container.innerHTML = list.map(skill => `
    <div class="skill-card glass-card">
      <div class="skill-header">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-pct">${skill.level}%</span>
      </div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" style="width: ${skill.level}%"></div>
      </div>
    </div>
  `).join('');
}

function renderSkillsFallback() {
  const container = document.getElementById('skills-grid');
  if (!container) return;
  container.innerHTML = `
    <div class="skill-card glass-card"><div class="skill-header"><span class="skill-name">Python & Deep Learning</span><span class="skill-pct">95%</span></div><div class="progress-bar-bg"><div class="progress-bar-fill" style="width: 95%"></div></div></div>
    <div class="skill-card glass-card"><div class="skill-header"><span class="skill-name">4G LTE & 5G NR</span><span class="skill-pct">92%</span></div><div class="progress-bar-bg"><div class="progress-bar-fill" style="width: 92%"></div></div></div>
    <div class="skill-card glass-card"><div class="skill-header"><span class="skill-name">srsRAN Deployment</span><span class="skill-pct">90%</span></div><div class="progress-bar-bg"><div class="progress-bar-fill" style="width: 90%"></div></div></div>
    <div class="skill-card glass-card"><div class="skill-header"><span class="skill-name">TensorFlow & Keras</span><span class="skill-pct">90%</span></div><div class="progress-bar-bg"><div class="progress-bar-fill" style="width: 90%"></div></div></div>
  `;
}

/* --------------------------------------------------------------------------
   4. Fetch & Render Projects from API
   -------------------------------------------------------------------------- */
let globalProjects = [];

async function fetchProjectsData() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  try {
    const response = await fetch('/api/projects');
    const json = await response.json();

    if (json.success) {
      globalProjects = json.data;
      renderProjects(globalProjects);
    }
  } catch (err) {
    console.error("Error fetching projects API:", err);
  }
}

function renderProjects(projects) {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  container.innerHTML = projects.map(proj => `
    <div class="project-card glass-card">
      <div class="project-img-wrapper">
        <img src="${proj.image}" alt="${proj.title}" class="project-img">
      </div>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-tag">${proj.category.toUpperCase()}</span>
          <span class="project-date">${proj.date}</span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-summary">${proj.summary}</p>
        
        <div class="project-tech-stack">
          ${proj.techStack.map(t => `<span class="tech-badge">${t}</span>`).join('')}
        </div>

        <div class="project-actions">
          <button class="btn btn-sm btn-gradient btn-glow" onclick="openProjectModal('${proj.id}')">
            <i class="fa-solid fa-circle-info"></i> View Details
          </button>
          <a href="${proj.links.github}" target="_blank" rel="noopener" class="btn btn-sm btn-glass">
            <i class="fa-brands fa-github"></i> Code
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   5. Interactive Modal Controller
   -------------------------------------------------------------------------- */
function initModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
}

window.openProjectModal = function(id) {
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');
  if (!modal || !content) return;

  const proj = globalProjects.find(p => p.id === id);
  if (!proj) return;

  content.innerHTML = `
    <div class="modal-header" style="margin-bottom: 20px;">
      <span class="project-tag" style="margin-bottom: 10px; display: inline-block;">${proj.category.toUpperCase()}</span>
      <h2 style="font-size: 1.8rem; margin-bottom: 8px;">${proj.title}</h2>
      <p style="color: var(--accent-cyan); font-size: 0.9rem;">Date: ${proj.date}</p>
    </div>
    
    <div style="margin-bottom: 24px;">
      <img src="${proj.image}" alt="${proj.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
      <h4 style="margin-bottom: 8px; color: var(--text-main);">Project Overview & Architecture:</h4>
      <p style="color: var(--text-muted); line-height: 1.7; font-size: 1rem;">${proj.description}</p>
    </div>

    <div style="margin-bottom: 24px;">
      <h4 style="margin-bottom: 12px;">Technologies & Tools Utilized:</h4>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${proj.techStack.map(t => `<span class="tech-pill"><i class="fa-solid fa-check-double"></i> ${t}</span>`).join('')}
      </div>
    </div>

    <div style="display: flex; gap: 16px;">
      <a href="${proj.links.github}" target="_blank" rel="noopener" class="btn btn-primary btn-glow">
        <i class="fa-brands fa-github"></i> View GitHub Repository
      </a>
      <button class="btn btn-glass" onclick="closeModal()">Close</button>
    </div>
  `;

  modal.classList.add('active');
};

window.closeModal = function() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.remove('active');
};

/* --------------------------------------------------------------------------
   6. Contact Form Submission via Express API POST /api/contact
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
      name: document.getElementById('form-name').value.trim(),
      email: document.getElementById('form-email').value.trim(),
      subject: document.getElementById('form-subject').value.trim(),
      message: document.getElementById('form-message').value.trim()
    };

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending Message...`;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        statusMsg.className = 'form-status-msg success';
        statusMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${result.message}`;
        form.reset();
      } else {
        statusMsg.className = 'form-status-msg error';
        statusMsg.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${result.error || 'Failed to send message.'}`;
      }
    } catch (err) {
      console.error("Form submit error:", err);
      statusMsg.className = 'form-status-msg error';
      statusMsg.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> Unable to connect to server API.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Send Message to Express API`;
    }
  });
}

/* --------------------------------------------------------------------------
   7. ScrollSpy Navbar Active Links
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}
