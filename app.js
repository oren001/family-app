/* ═══════════════════════════════════════════════
   FAMILY APP — JAVASCRIPT ENGINE + FIREBASE LIVE
   ═══════════════════════════════════════════════ */

'use strict';

// ── FIREBASE CONFIG ──
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getDatabase, ref, push, onValue, set, get } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyCcnpQDPsQptHdZKHupXOZNqNbO1JOD1Ss",
  authDomain: "general-4686c.firebaseapp.com",
  databaseURL: "https://general-4686c-default-rtdb.firebaseio.com",
  projectId: "general-4686c",
  storageBucket: "general-4686c.firebasestorage.app",
  messagingSenderId: "810223700186",
  appId: "1:810223700186:web:11766b1aa58bbc0ad7fde3",
  measurementId: "G-F6MSDH1LS3"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseApp);
const analytics = getAnalytics(firebaseApp);

// Firebase refs
const rsvpRef = ref(db, 'family-reunion-2026/rsvp');
const visitsRef = ref(db, 'family-reunion-2026/visits');

// ── PHOTO DATA (from WhatsApp export) ──
const PHOTOS = [
  { file: 'IMG-20260422-WA0084.jpg', caption: 'ממו רשל — הסבתא היפיפיה שלנו', tag: 'historic', wide: true },
  { file: 'IMG-20260422-WA0086.jpg', caption: 'טונטון אלי', tag: 'historic' },
  { file: 'IMG-20260422-WA0050.jpg', caption: 'משפחה — ראול ופורטונה', tag: 'historic' },
  { file: 'IMG-20260422-WA0091.jpg', caption: 'תמונה נדירה — בחור צעיר 1947', tag: 'historic' },
  { file: 'IMG-20260422-WA0029.jpg', caption: 'עם טונטון ג'וזף', tag: 'historic' },
  { file: 'IMG-20260419-WA0099.jpg', caption: 'עלייה לקבר — יוסף אוזן ז"ל', tag: 'historic' },
  { file: 'IMG-20260419-WA0087.jpg', caption: 'ממי רשל עם ילדיה — ריקי, איציק, מורדכי, מירי, דינה', tag: 'family' },
  { file: 'IMG-20260419-WA0092.jpg', caption: 'תמונה משפחתית', tag: 'family' },
  { file: 'IMG-20260419-WA0093.jpg', caption: 'עם דודה גרמן ז"ל', tag: 'family' },
  { file: 'IMG-20260417-WA0003.jpg', caption: 'הנחת תפילין — נתן בן סטיב 🎉', tag: 'events' },
  { file: 'IMG-20260416-WA0022.jpg', caption: 'ריקי — מכינה פיתות סאלוף!', tag: 'family' },
  { file: 'IMG-20260411-WA0025.jpg', caption: 'אורן וייס — שלום לכולם מאוסטרליה! 🇦🇺', tag: 'family' },
  { file: 'IMG-20260419-WA0061.jpg', caption: 'פלייר אירועים — סטיב ואשתו', tag: 'events' },
  { file: 'IMG-20260420-WA0001.jpg', caption: 'זיכרון — רובר ז"ל', tag: 'historic' },
  { file: 'IMG-20260420-WA0003.jpg', caption: 'תעודת פטירה 1955 — חליפה', tag: 'historic' },
  { file: 'IMG-20260420-WA0004.jpg', caption: 'תעודת לידה מקאירואן — 1995', tag: 'historic' },
  { file: 'IMG-20260422-WA0025.jpg', caption: 'ג'וזף ז"ל — מי מזהה?', tag: 'historic' },
  { file: 'IMG-20260418-WA0017.jpg', caption: 'אמן! — דוד בן סרג', tag: 'events', wide: true },
  { file: 'IMG-20260422-WA0026.jpg', caption: 'תמונה ישנה — ראול ז"ל', tag: 'historic' },
  { file: 'IMG-20260421-WA0000.jpg', caption: 'האחות היקרה ז"ל — הפייס הזכיר', tag: 'family' },
];

// ── GALLERY ──
function initGallery() {
  const grid = document.getElementById('galleryGrid');
  const basePath = 'C:/Users/oren weiss/Downloads/WhatsApp_Family_Export/';
  // Use file:// protocol for local files
  
  let currentFilter = 'all';
  let currentIndex = 0;
  const visiblePhotos = () =>
    PHOTOS.filter(p => currentFilter === 'all' || p.tag === currentFilter);

  function renderGallery() {
    grid.innerHTML = '';
    visiblePhotos().forEach((photo, i) => {
      const item = document.createElement('div');
      item.className = `gallery-item${photo.wide ? ' wide' : ''}`;
      item.dataset.index = i;

      const overlay = document.createElement('div');
      overlay.className = 'gallery-overlay';

      const captionEl = document.createElement('div');
      captionEl.className = 'gallery-caption';
      
      const tag = document.createElement('span');
      tag.className = 'gallery-tag';
      tag.textContent = photo.tag === 'historic' ? '📜 היסטורי' : 
                        photo.tag === 'events' ? '🎉 אירוע' : '👨‍👩‍👧‍👦 משפחה';
      
      const capText = document.createElement('p');
      capText.textContent = photo.caption;

      captionEl.appendChild(tag);
      captionEl.appendChild(capText);
      overlay.appendChild(captionEl);

      // Try to load image from local export folder
      const img = document.createElement('img');
      img.alt = photo.caption;
      img.loading = 'lazy';
      
      // Try as file URL
      img.src = `file:///C:/Users/oren%20weiss/Downloads/WhatsApp_Family_Export/${encodeURIComponent(photo.file)}`;
      img.onerror = () => {
        // Fallback: show placeholder
        item.style.background = generateGradient(photo.tag);
        item.style.display = 'flex';
        item.style.alignItems = 'center';
        item.style.justifyContent = 'center';
        const placeholder = document.createElement('div');
        placeholder.style.cssText = 'font-size:3rem;text-align:center;padding:20px;';
        placeholder.innerHTML = (photo.tag === 'historic' ? '📜' : photo.tag === 'events' ? '🎉' : '📸') + 
          `<p style="font-size:0.7rem;color:#a89060;margin-top:8px;font-family:Heebo,sans-serif">${photo.caption}</p>`;
        img.style.display = 'none';
        item.appendChild(placeholder);
      };

      item.appendChild(img);
      item.appendChild(overlay);

      item.addEventListener('click', () => {
        currentIndex = i;
        openLightbox(visiblePhotos(), i);
      });

      grid.appendChild(item);
    });
  }

  function generateGradient(tag) {
    if (tag === 'historic') return 'linear-gradient(135deg,#1a2a1a,#2a1a0a)';
    if (tag === 'events') return 'linear-gradient(135deg,#1a1a2a,#2a2a1a)';
    return 'linear-gradient(135deg,#1a2a20,#0a1a15)';
  }

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderGallery();
    });
  });

  renderGallery();
}

// ── LIGHTBOX ──
function openLightbox(photos, index) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  let cur = index;

  function show(i) {
    cur = (i + photos.length) % photos.length;
    img.src = `file:///C:/Users/oren%20weiss/Downloads/WhatsApp_Family_Export/${encodeURIComponent(photos[cur].file)}`;
    img.alt = photos[cur].caption;
    caption.textContent = photos[cur].caption;
  }

  show(index);
  lightbox.classList.add('open');

  document.getElementById('lightboxPrev').onclick = () => show(cur - 1);
  document.getElementById('lightboxNext').onclick = () => show(cur + 1);
  document.getElementById('lightboxClose').onclick = closeLightbox;
  document.getElementById('lightboxOverlay').onclick = closeLightbox;

  // Keyboard
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'Escape') { closeLightbox(); document.removeEventListener('keydown', onKey); }
  };
  document.addEventListener('keydown', onKey);
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ── NAVBAR ──
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNav();
  });

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => links.classList.remove('open'));
  });
}

function updateActiveNav() {
  const sections = ['home', 'history', 'tree', 'gallery', 'map', 'reunion'];
  let active = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < 200) active = id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === active);
  });
}

// ── COUNTER ANIMATION ──
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();
    
    function update(time) {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ── INTERSECTION OBSERVER (AOS) ──
function initAnimations() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('aos-visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-aos]').forEach(el => io.observe(el));

  // Counter animation when hero is visible
  const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      heroObserver.disconnect();
    }
  }, { threshold: 0.3 });
  
  const hero = document.querySelector('.hero');
  if (hero) heroObserver.observe(hero);
}

// ── COUNTDOWN ──
function initCountdown() {
  const target = new Date('2026-07-26T10:00:00');
  
  function update() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '🎉';
      document.getElementById('cd-hours').textContent = '🎊';
      document.getElementById('cd-mins').textContent = '🎉';
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);

    document.getElementById('cd-days').textContent = days;
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  }

  update();
  setInterval(update, 60000);
}

// ── QUOTES CAROUSEL ──
function initQuotes() {
  const quotes = document.querySelectorAll('.quote');
  const dotsContainer = document.getElementById('carouselDots');
  let current = 0;
  let timer;

  // Create dots
  quotes.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = `carousel-dot${i === 0 ? ' active' : ''}`;
    dot.addEventListener('click', () => { goTo(i); resetTimer(); });
    dotsContainer.appendChild(dot);
  });

  function goTo(i) {
    quotes[current].classList.remove('active');
    document.querySelectorAll('.carousel-dot')[current].classList.remove('active');
    current = (i + quotes.length) % quotes.length;
    quotes[current].classList.add('active');
    document.querySelectorAll('.carousel-dot')[current].classList.add('active');
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  resetTimer();
}

// ── TREE NODE MODAL ──
function initTreeNodes() {
  const modal = document.getElementById('nodeModal');
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');
  const modalIcon = document.getElementById('modalIcon');

  document.querySelectorAll('.tree-node').forEach(node => {
    node.addEventListener('click', () => {
      const info = node.dataset.info;
      if (!info) return;
      
      modalTitle.textContent = node.querySelector('.node-name')?.textContent || '';
      modalText.textContent = info;
      modalIcon.textContent = node.querySelector('.node-avatar')?.textContent || '👤';
      modal.classList.add('open');
    });
  });

  [overlay, closeBtn].forEach(el => {
    el?.addEventListener('click', () => modal.classList.remove('open'));
  });
}

// ── RSVP — FIREBASE REAL-TIME ──
function initRSVP() {
  const btn = document.getElementById('rsvpBtn');
  const countEl = document.getElementById('rsvpCount');
  const list = document.getElementById('rsvpList');
  const storageKey = 'family-rsvp-name';
  let myName = localStorage.getItem(storageKey);

  // Live listener — updates for ALL users in real time
  onValue(rsvpRef, (snapshot) => {
    const data = snapshot.val() || {};
    const entries = Object.values(data);
    countEl.textContent = entries.length;
    list.innerHTML = '';
    entries.forEach(entry => {
      const span = document.createElement('span');
      span.className = 'rsvp-name';
      span.textContent = entry.flag + ' ' + entry.name;
      list.appendChild(span);
    });
    // If already registered, show confirmed state
    if (myName) {
      btn.textContent = '✅ נרשמת! À bientôt!';
      btn.classList.add('confirmed-btn');
      btn.disabled = true;
    }
  });

  btn.addEventListener('click', () => {
    if (myName) return;
    // Ask for name
    const input = prompt('מה השם שלך? / Quel est ton prénom?', '');
    if (!input || !input.trim()) return;
    myName = input.trim();
    localStorage.setItem(storageKey, myName);
    // Save to Firebase
    push(rsvpRef, {
      name: myName,
      flag: '🎉',
      timestamp: Date.now()
    });
    btn.textContent = '✅ נרשמת! À bientôt!';
    btn.classList.add('confirmed-btn');
    btn.disabled = true;
    createConfetti();
  });
}

function createConfetti() {
  const colors = ['#d4af37', '#2d9348', '#4169E1', '#ff6b35'];
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: fixed;
      left: ${Math.random() * 100}vw;
      top: -10px;
      width: ${Math.random() * 10 + 5}px;
      height: ${Math.random() * 10 + 5}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      z-index: 99999;
      animation: confettiFall ${Math.random() * 2 + 1.5}s linear forwards;
      transform: rotate(${Math.random() * 360}deg);
    `;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 4000);
  }
}

// Add confetti keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes confettiFall {
    to {
      transform: translateY(105vh) rotate(720deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ── MAP INTERACTION ──
function initMap() {
  document.querySelectorAll('.map-pin').forEach(pin => {
    pin.addEventListener('click', () => {
      const country = pin.dataset.country;
      document.querySelectorAll('.country-card').forEach(card => {
        card.classList.remove('active');
      });
      const card = document.getElementById(`card-${country}`);
      if (card) card.classList.add('active');
    });
  });
}

// ── SMOOTH REVEAL ON SCROLL ──
function initScrollReveal() {
  const els = document.querySelectorAll('.stat-card, .detail-card, .tree-node, .timeline-card, .country-card, .route-step');
  
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }, e.target.dataset.delay || 0);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    el.dataset.delay = i * 60;
    io.observe(el);
  });
}

// ── VISIT COUNTER (Firebase) ──
function trackVisit() {
  push(visitsRef, { ts: Date.now(), ua: navigator.language });
}

// ── INIT ALL ──
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAnimations();
  initGallery();
  initCountdown();
  initQuotes();
  initTreeNodes();
  initRSVP();
  initMap();
  setTimeout(initScrollReveal, 100);
  trackVisit();
  console.log(`
  🕊️ משפחת אוזן-דמרי | La Famille Uzan-Demri
  ═══════════════════════════════════════════
  🔥 Firebase LIVE | Photos: ${PHOTOS.length} | Members: 60+
  `);
});
