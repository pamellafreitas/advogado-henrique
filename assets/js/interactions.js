// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
const navLinks = document.querySelectorAll('.nav-mobile-overlay .nav-link, .nav-mobile-overlay .nav-cta');

navToggle.addEventListener('click', () => {
  navMobile.classList.toggle('active');
  document.body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Navigation Background on Scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const iconSun = document.getElementById('iconSun');
const iconMoon = document.getElementById('iconMoon');
const htmlEl = document.documentElement;

// Check local storage or system preference on load
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light' || (!savedTheme && window.matchMedia('(prefers-color-scheme: light)').matches)) {
  htmlEl.setAttribute('data-theme', 'light');
  iconSun.classList.remove('hidden');
  iconMoon.classList.add('hidden');
}

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlEl.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  htmlEl.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  if (newTheme === 'light') {
    iconSun.classList.remove('hidden');
    iconMoon.classList.add('hidden');
  } else {
    iconSun.classList.add('hidden');
    iconMoon.classList.remove('hidden');
  }
});

// Cursor Glow Effect
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Smooth animate cursor to avoid lag
function animateCursor() {
  cursorGlow.style.left = `${mouseX}px`;
  cursorGlow.style.top = `${mouseY}px`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Service Card Hover Effect (Light passing over)
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});

// WebGL-like Canvas Animation on Hero Button
const canvas = document.getElementById('heroBtnCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let time = 0;
  
  function drawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw subtle animated wave/gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    const stop1 = (Math.sin(time * 0.05) + 1) * 0.5; // Oscillates 0 to 1
    
    // Using theme-based transparent colors
    gradient.addColorStop(0, `rgba(193, 127, 89, ${0.1 + stop1 * 0.15})`);
    gradient.addColorStop(0.5, `rgba(201, 169, 110, ${0.1 + (1-stop1) * 0.15})`);
    gradient.addColorStop(1, `rgba(193, 127, 89, ${0.1 + stop1 * 0.15})`);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw subtle moving particles
    ctx.fillStyle = 'rgba(245, 240, 235, 0.2)';
    for(let i = 0; i < 5; i++) {
      const px = (Math.sin(time * 0.02 + i) * 0.5 + 0.5) * canvas.width;
      const py = (Math.cos(time * 0.03 + i) * 0.5 + 0.5) * canvas.height;
      ctx.beginPath();
      ctx.arc(px, py, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    
    time++;
    requestAnimationFrame(drawCanvas);
  }
  drawCanvas();
}

// Scroll Reveal Intersection Observer
const revealElements = document.querySelectorAll(
  '.reveal, .reveal-clip-left, .reveal-slide-right, .reveal-clip-up, .reveal-pop, .reveal-zoom, .reveal-soft, .stagger-children, .stagger-scale, .stagger-blur, .stagger-pop, .stagger-draw, .stagger-soft, .stagger-clip'
);

const revealOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -150px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, revealOptions);

revealElements.forEach(el => {
  revealObserver.observe(el);
});
