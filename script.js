/* ============================================
   QuantSync — script.js
   ============================================ */

'use strict';

/* ---- Hero Slider (Webtactic photo style) ---- */
(function () {
  const track   = document.getElementById('hsTrack');
  const dotsBox = document.getElementById('hsDots');
  const nextBtn = document.getElementById('hsNext');
  const progBar = document.getElementById('hsProgress');
  const curNum  = document.getElementById('hsCur');
  if (!track) return;

  const slides  = track.querySelectorAll('.hs-slide');
  const total   = slides.length;
  let current   = 0;
  let autoTimer = null;
  const DURATION = 5500;

  /* Build dots */
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'hs-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', 'Slide ' + (i + 1));
    d.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); });
    dotsBox.appendChild(d);
  });

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function goTo(idx) {
    slides[current].classList.remove('active');
    current = (idx + total) % total;
    slides[current].classList.add('active');
    track.style.transform = `translateX(-${current * 100}%)`;
    if (curNum) curNum.textContent = pad(current + 1);
    dotsBox.querySelectorAll('.hs-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
    resetProgress();
  }

  function resetProgress() {
    if (!progBar) return;
    progBar.style.transition = 'none';
    progBar.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      progBar.style.transition = `width ${DURATION}ms linear`;
      progBar.style.width = '100%';
    }));
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), DURATION);
  }
  function stopAuto() { clearInterval(autoTimer); }

  if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

  let touchX = 0;
  track.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { stopAuto(); goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
  }, { passive: true });

  track.addEventListener('mouseenter', stopAuto);
  track.addEventListener('mouseleave', startAuto);

  slides[0].classList.add('active');
  startAuto();
  resetProgress();
})();

/* ---- Page fade-in ---- */
(function () {
  const overlay = document.getElementById('page-overlay');
  if (!overlay) return;
  overlay.style.opacity = '1';
  overlay.style.transition = 'none';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    overlay.style.transition = 'opacity 0.35s ease';
    overlay.style.opacity = '0';
  }));
})();

/* ---- Scroll progress bar ---- */
(function () {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
})();

/* ---- Custom cursor (desktop only) ---- */
(function () {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  let mx = -100, my = -100, rx = -100, ry = -100;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  const tick = () => {
    rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(tick);
  };
  tick();
  document.querySelectorAll('a, button, .svc-item, .pstep, .tcard').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });
})();

/* ---- Navbar scroll ---- */
(function () {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const upd = () => nav.classList.toggle('scrolled', window.scrollY > 48);
  window.addEventListener('scroll', upd, { passive: true });
  upd();
})();

/* ---- Mobile menu ---- */
(function () {
  const btn   = document.getElementById('hamburger');
  const menu  = document.getElementById('mobileMenu');
  const close = document.getElementById('mobileClose');
  if (!btn || !menu) return;
  const open = () => { menu.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const shut = () => { menu.classList.remove('open'); document.body.style.overflow = ''; };
  btn.addEventListener('click', open);
  if (close) close.addEventListener('click', shut);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', shut));
  document.addEventListener('keydown', e => e.key === 'Escape' && shut());
})();

/* ---- Scroll reveal ---- */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ---- Smooth anchor scroll ---- */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
})();

/* ---- Magnetic button effect ---- */
(function () {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
      this.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', function () {
      this.style.transform = '';
      this.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
      setTimeout(() => { this.style.transition = ''; }, 500);
    });
  });
})();

/* ---- Project Slider ---- */
(function () {
  const track   = document.getElementById('projTrack');
  const prevBtn = document.getElementById('projPrev');
  const nextBtn = document.getElementById('projNext');
  const dotsBox = document.getElementById('projDots');
  if (!track || !prevBtn || !nextBtn) return;

  const CARDS = track.querySelectorAll('.proj-card');
  const total = CARDS.length;
  let current = 0, startX = 0, isDragging = false;

  function perView() { return window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3; }
  function maxIdx()  { return total - perView(); }

  function buildDots() {
    dotsBox.innerHTML = '';
    for (let i = 0; i <= maxIdx(); i++) {
      const d = document.createElement('button');
      d.className = 'proj-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      dotsBox.appendChild(d);
    }
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, maxIdx()));
    const cardW = track.querySelector('.proj-card').offsetWidth;
    track.style.transform = `translateX(-${current * (cardW + 20)}px)`;
    dotsBox.querySelectorAll('.proj-dot').forEach((d, i) => d.classList.toggle('active', i === current));
    prevBtn.disabled = current <= 0;
    nextBtn.disabled = current >= maxIdx();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  track.addEventListener('mousedown', e => { isDragging = true; startX = e.clientX; track.classList.add('dragging'); });
  document.addEventListener('mouseup', e => {
    if (!isDragging) return;
    const diff = startX - e.clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
    isDragging = false; track.classList.remove('dragging');
  });
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  buildDots(); goTo(0);
  window.addEventListener('resize', () => { buildDots(); goTo(Math.min(current, maxIdx())); });

  let autoplay = setInterval(() => goTo(current >= maxIdx() ? 0 : current + 1), 4000);
  track.addEventListener('mouseenter', () => clearInterval(autoplay));
  track.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => goTo(current >= maxIdx() ? 0 : current + 1), 4000);
  });
})();

/* ---- FAQ accordion ---- */
(function () {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });
})();

/* ---- Contact form ---- */
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('successMessage');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(f => {
      f.style.borderColor = '';
      if (!f.value.trim()) { valid = false; f.style.borderColor = '#ef4444'; }
    });
    if (!valid) return;
    if (btn) { btn.disabled = true; btn.textContent = 'Sendingâ€¦'; }
    setTimeout(() => {
      if (btn) btn.style.display = 'none';
      if (success) { success.style.display = 'block'; success.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      const name = (document.getElementById('firstName')?.value || '') + ' ' + (document.getElementById('lastName')?.value || '');
      const svc  = document.getElementById('service')?.value || '';
      const msg  = encodeURIComponent(`🔶 *Hi QuantSync!*\n\nName: ${name.trim()}\nInterested in: ${svc}\n\nLooking forward to connecting!`);
      setTimeout(() => window.open(`https://wa.me/917238968662?text=${msg}`, '_blank'), 1400);
    }, 1600);
  });
})();

/* ---- Page transitions ---- */
(function () {
  const overlay = document.getElementById('page-overlay');
  if (!overlay) return;
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.includes('http') || href.includes('wa.me') || href.includes('mailto') || href.includes('tel')) return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      overlay.style.opacity = '1';
      overlay.style.transition = 'opacity 0.22s ease';
      setTimeout(() => { window.location.href = href; }, 240);
    });
  });
})();

/* ---- Stagger service rows ---- */
(function () {
  const rows = document.querySelectorAll('.svc-item');
  if (!rows.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateX(0)'; io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  rows.forEach((row, i) => {
    row.style.opacity = '0'; row.style.transform = 'translateX(-16px)';
    row.style.transition = `opacity 0.55s ease ${i * 0.07}s, transform 0.55s cubic-bezier(0.16,1,0.3,1) ${i * 0.07}s`;
    io.observe(row);
  });
})();

/* ---- Inject shake keyframe ---- */
(function () {
  const s = document.createElement('style');
  s.textContent = `@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}`;
  document.head.appendChild(s);
})();

/* ---- Preloader ---- */
(function () {
  const loader = document.getElementById('preloader');
  const bar    = document.getElementById('preBar');
  if (!loader) return;

  // Kick off the loading bar animation
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (bar) bar.style.width = '100%';
  }));

  // Hide preloader after 1.4s
  setTimeout(() => {
    loader.classList.add('hidden');
    // Remove from DOM after transition
    setTimeout(() => { if (loader.parentNode) loader.remove(); }, 600);
  }, 1400);
})();

/* ---- Exit-Intent Popup ---- */
(function () {
  const popup   = document.getElementById('exitPopup');
  const closeBtn = document.getElementById('exitClose');
  const dismiss = document.getElementById('exitDismiss');
  const ctaBtn  = document.getElementById('exitCTA');
  if (!popup) return;

  // Show only once per session
  if (sessionStorage.getItem('qc_exit_shown')) return;

  let shown = false;

  function showPopup() {
    if (shown) return;
    shown = true;
    sessionStorage.setItem('qc_exit_shown', '1');
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function hidePopup() {
    popup.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Trigger on mouse leaving top of page
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 5) {
      // Small delay so it doesn't fire on normal navigation
      setTimeout(showPopup, 200);
    }
  });

  // Mobile: trigger after 25s of inactivity
  let mobileTimer = setTimeout(() => {
    if (window.matchMedia('(pointer: coarse)').matches) showPopup();
  }, 25000);

  if (closeBtn) closeBtn.addEventListener('click', hidePopup);
  if (dismiss) dismiss.addEventListener('click', hidePopup);

  // Close on overlay click
  popup.addEventListener('click', (e) => {
    if (e.target === popup) hidePopup();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hidePopup();
  });

  // If user clicks the CTA, mark as shown and allow navigation
  if (ctaBtn) ctaBtn.addEventListener('click', () => {
    sessionStorage.setItem('qc_exit_shown', '1');
  });
})();

/* ============================================
   QUANTUMBOT CUSTOM CHAT WIDGET
   ============================================ */
(function setupQuantumBot() {
  // Add only if not on ad.html
  if (window.location.pathname.includes('ad.html')) return;

  const botHTML = `
  <div id="qbot-container">
    <button id="qbot-trigger" aria-label="Open Chat">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
    </button>
    
    <div id="qbot-window">
      <div id="qbot-header">
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="width:10px;height:10px;background:#22c55e;border-radius:50%;box-shadow:0 0 10px #22c55e;"></div>
          <strong>QuantSync Bot</strong>
        </div>
        <button id="qbot-close">✕</button>
      </div>
      
      <div id="qbot-messages">
        <div class="qbot-msg bot">Hi there! 👋 I'm QuantSync. How can I help you scale your business today?</div>
      </div>
      
      <div id="qbot-options">
        <button class="qbot-opt" data-ans="We build complete digital growth engines. This includes high-converting websites, WhatsApp/AI automation, and targeted lead generation funnels.">What do you do?</button>
        <button class="qbot-opt" data-ans="Our plans are custom tailored for each business. We offer a 'Free Growth Plan' audit where we map out exactly what you need without any commitment!">Pricing & Plans?</button>
        <button class="qbot-opt" data-ans="Yes! We specialize in helping early-stage startups and scaling agencies build their entire digital pipeline from scratch.">Work with startups?</button>
        <button class="qbot-opt" data-ans="We are based in India, but our digital growth systems power businesses globally.">Where are you located?</button>
        <button class="qbot-opt" data-ans="Absolutely! You can close this chat and scroll up to the 'Our Work' section, or click the 'Watch Demo Video' button to see us in action.">Can I see past work?</button>
        <button class="qbot-opt" data-ans="Got it! You can reach our team via WhatsApp directly. <br><br><a href='https://wa.me/917238968662?text=🔶%20*Hi%20QuantSync!*' target='_blank' style='color:var(--orange-b);text-decoration:underline;'>Click here to WhatsApp us</a>">Talk to a human</button>
      </div>
    </div>
  </div>
  `;

  document.body.insertAdjacentHTML('beforeend', botHTML);

  const container = document.getElementById('qbot-container');
  const trigger = document.getElementById('qbot-trigger');
  const closeBtn = document.getElementById('qbot-close');
  const windowEl = document.getElementById('qbot-window');
  const msgBox = document.getElementById('qbot-messages');
  const options = document.querySelectorAll('.qbot-opt');

  if (!trigger) return;

  trigger.addEventListener('click', () => {
    container.classList.add('open');
  });

  closeBtn.addEventListener('click', () => {
    container.classList.remove('open');
  });

  options.forEach(opt => {
    opt.addEventListener('click', function() {
      // User Message
      const userText = this.innerText;
      msgBox.innerHTML += `<div class="qbot-msg user">${userText}</div>`;
      
      // Delay for bot reply
      setTimeout(() => {
        const botAns = this.getAttribute('data-ans');
        msgBox.innerHTML += `<div class="qbot-msg bot">${botAns}</div>`;
        msgBox.scrollTop = msgBox.scrollHeight;
      }, 600);
      
      msgBox.scrollTop = msgBox.scrollHeight;
      
      // Hide button after asked
      this.style.display = 'none';
    });
  });
})();

