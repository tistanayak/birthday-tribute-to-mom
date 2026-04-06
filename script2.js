/* ═══════════════════════════════════════════════════
   NANDINI NAYAK — 45th Birthday Cinematic Experience
   script.js
═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────
     1. TYPING ANIMATION
  ───────────────────────────────────────────── */
  const titleEl = document.getElementById('hero-title');
  const fullText = 'Happy 42nd Birthday,\nMAAAATASHREEEEE!';
  let charIdx = 0;
  let typingDone = false;

  function type() {
    if (charIdx <= fullText.length) {
      const displayed = fullText.slice(0, charIdx).replace('\n', '<br>');
      titleEl.innerHTML = displayed + '<span class="cursor">|</span>';
      charIdx++;
      const delay = charIdx === 1 ? 900 : Math.random() * 120 + 100;
      setTimeout(type, delay);
    } else {
      typingDone = true;
      // Remove cursor blink after pause
      setTimeout(() => {
        const cur = titleEl.querySelector('.cursor');
        if (cur) cur.style.display = 'none';
      }, 2800);
    }
  }
  // Start typing after hero entrance animation settles
  setTimeout(type, 1100);

  /* ─────────────────────────────────────────────
     2. BALLOONS
  ───────────────────────────────────────────── */
  const balloonColors = [
    '#e8bfac', '#c9756a', '#c8a96e',
    '#d4a0b0', '#f5ede0', '#b56e60',
    '#e8d5a3', '#a87060'
  ];
  const balloonContainer = document.getElementById('balloons-container');

  function spawnBalloon() {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = Math.random() * 100 + '%';
    b.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    const dur = 9 + Math.random() * 7;
    const delay = Math.random() * 3;
    b.style.animationDuration = dur + 's';
    b.style.animationDelay = delay + 's';
    b.style.width = (38 + Math.random() * 18) + 'px';
    b.style.height = (46 + Math.random() * 20) + 'px';
    balloonContainer.appendChild(b);
    setTimeout(() => b.remove(), (dur + delay) * 1000 + 500);
  }

  // Initial burst
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnBalloon, i * 300);
  }
  // Continuous drip
  setInterval(spawnBalloon, 1800);

  /* ─────────────────────────────────────────────
     3. CONFETTI BURST
  ───────────────────────────────────────────── */
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let confettiParticles = [];
  let animId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const confettiColors = [
    '#c8a96e', '#e8bfac', '#c9756a', '#f5ede0',
    '#d4a0b0', '#e8d5a3', '#a87060', '#fff8f0'
  ];

  function createParticle(x, y) {
    return {
      x, y,
      vx: (Math.random() - 0.5) * 14,
      vy: -(Math.random() * 18 + 8),
      size: Math.random() * 7 + 3,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      gravity: 0.45,
      alpha: 1,
      shape: Math.random() > 0.5 ? 'rect' : 'circle'
    };
  }

  function launchConfetti(x, y) {
    for (let i = 0; i < 160; i++) {
      confettiParticles.push(createParticle(x, y));
    }
    if (!animId) animateConfetti();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiParticles = confettiParticles.filter(p => p.alpha > 0.02);

    confettiParticles.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.98;
      p.rotation += p.rotSpeed;
      if (p.y > canvas.height * 0.6) p.alpha -= 0.018;
      else p.alpha -= 0.004;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    if (confettiParticles.length > 0) {
      animId = requestAnimationFrame(animateConfetti);
    } else {
      animId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  const celebrateBtn = document.getElementById('celebrate-btn');
  celebrateBtn.addEventListener('click', function (e) {
    const rect = celebrateBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    launchConfetti(cx, cy);
    spawnHearts(12);
    // Extra burst from corners
    setTimeout(() => launchConfetti(0, canvas.height * 0.7), 300);
    setTimeout(() => launchConfetti(canvas.width, canvas.height * 0.7), 500);
  });

  /* ─────────────────────────────────────────────
     4. FLOATING HEARTS
  ───────────────────────────────────────────── */
  const heartsContainer = document.getElementById('hearts-container');
  const heartEmojis = ['❤️', '🌸', '💕', '🌷', '💖', '✨', '🎀'];

  function spawnHearts(count = 6) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const h = document.createElement('div');
        h.className = 'heart';
        h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        h.style.left = (10 + Math.random() * 80) + '%';
        h.style.animationDuration = (3 + Math.random() * 2.5) + 's';
        h.style.animationDelay = (Math.random() * 0.4) + 's';
        h.style.fontSize = (1 + Math.random() * 1.2) + 'rem';
        heartsContainer.appendChild(h);
        setTimeout(() => h.remove(), 7000);
      }, i * 120);
    }
  }

  // Ambient hearts every 5s
  setInterval(() => spawnHearts(2), 5000);

  /* ─────────────────────────────────────────────
     5. FILM REEL GALLERY
  ───────────────────────────────────────────── */

  /*
   * ── HOW TO ADD PHOTOS ──────────────────────
   * Place your image files in the images/ folder.
   * Add entries to the array below with:
   *   src:     path relative to index.html  e.g. "images/photo1.jpg"
   *   caption: text shown in lightbox
   *
   * The gallery auto-loops infinitely regardless
   * of how many images you add.
   * ────────────────────────────────────────── */
  const galleryImages = [
  { src: 'pics/image1.jpeg', caption: 'A beautiful memory that lives forever 🌸' },
  { src: 'pics/image2.jpeg', caption: 'Your smile lights up every room ❤️' },
  { src: 'pics/image3.jpeg', caption: 'Grace, love, and warmth in one frame ✨' },
  { src: 'pics/image4.jpeg', caption: 'The heart of our family 🌷' },
  { src: 'pics/image5.jpeg', caption: 'Forever loved, forever cherished 💕' },
  { src: 'pics/image6.jpg', caption: 'Your love is our biggest strength 💖' },
  { src: 'pics/image8.jpg', caption: 'Moments with you are pure happiness 🌼' },
  { src: 'pics/image9.jpg', caption: 'Every memory with you is special 💫' },
  { src: 'pics/image10.jpg', caption: 'Your presence makes everything brighter 🌟' },
  { src: 'pics/image11.jpg', caption: 'A lifetime of love captured here 💝' },
  { src: 'pics/image12.jpg', caption: 'You make ordinary days magical ✨' },
  { src: 'pics/image13.jpg', caption: 'Smiles, love, and beautiful memories 🌸' },
  { src: 'pics/image14.jpg', caption: 'Your warmth makes life beautiful 💗' },
  { src: 'pics/image15.jpg', caption: 'Forever grateful for you 💞' },
  { src: 'pics/image16.jpeg', caption: 'Our happiness begins with you 🌷' },
  { src: 'pics/image17.jpeg', caption: 'A picture filled with love and joy 💫' },
  { src: 'pics/image18.jpeg', caption: 'Always our guiding light 💖' },
];

  const filmTrack = document.getElementById('film-track');
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lightbox-img');
  const lbCap     = document.getElementById('lightbox-caption');
  const lbClose   = document.getElementById('lightbox-close');

  // Build double set for seamless infinite loop
  const allFrames = [...galleryImages, ...galleryImages];

  allFrames.forEach((item, idx) => {
    const frame = document.createElement('div');
    frame.className = 'film-frame';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption;
    img.loading = 'lazy';

    // Graceful placeholder if image fails to load
    img.onerror = function () {
      frame.classList.add('placeholder');
      img.remove();
    };

    const label = document.createElement('div');
    label.className = 'film-frame-label';
    label.textContent = String(((idx % galleryImages.length) + 1)).padStart(2, '0');

    frame.appendChild(img);
    frame.appendChild(label);
    filmTrack.appendChild(frame);

    // Lightbox on click
    frame.addEventListener('click', () => {
      lbImg.src = item.src;
      lbCap.textContent = item.caption;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  /* ── FILM PERFORATIONS ─────────────────────── */
  function buildPerforations(id) {
    const el = document.getElementById(id);
    const count = Math.ceil(window.innerWidth / 32) + 4;
    for (let i = 0; i < count; i++) {
      const h = document.createElement('div');
      h.className = 'perf-hole';
      el.appendChild(h);
    }
  }
  buildPerforations('perf-top');
  buildPerforations('perf-bottom');
  
  /* ─────────────────────────────────────────────
   6. AUDIO
───────────────────────────────────────────── */

const audio    = document.getElementById('bg-music');
const audioBtn = document.getElementById('audio-btn');
const playIcon = document.getElementById('play-icon');
const pauseIcon= document.getElementById('pause-icon');

let playing = false;

/* Ensure audio loads properly */
audio.load();
audio.volume = 0.35;

function fadeAudio(target, duration = 1000) {

  const start = audio.volume;
  const diff = target - start;
  const startTime = performance.now();

  function step(time) {

    const progress = Math.min((time - startTime) / duration, 1);
    audio.volume = start + diff * progress;

    if (progress < 1) {
      requestAnimationFrame(step);
    }

  }

  requestAnimationFrame(step);

}

audioBtn.addEventListener('click', async () => {

  try {

    if (!playing) {

      await audio.play();

      playing = true;

      playIcon.style.display = 'none';
      pauseIcon.style.display = '';

      fadeAudio(0.35);

    } else {

      fadeAudio(0, 500);

      setTimeout(() => {

        audio.pause();

        playing = false;

        playIcon.style.display = '';
        pauseIcon.style.display = 'none';

      }, 500);

    }

  } catch (err) {
    console.log("Audio playback blocked:", err);
  }

});

  /* ─────────────────────────────────────────────
     7. SCROLL REVEAL
  ───────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));

  /* ─────────────────────────────────────────────
     8. FILM BURN TRANSITION on scroll
  ───────────────────────────────────────────── */
  const burn = document.getElementById('film-burn');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const curr = window.scrollY;
    const delta = Math.abs(curr - lastScroll);
    if (delta > 80) {
      burn.style.opacity = '1';
      setTimeout(() => { burn.style.opacity = '0'; burn.style.transition = 'opacity .6s'; }, 120);
    }
    lastScroll = curr;
  }, { passive: true });

  /* ─────────────────────────────────────────────
     9. DRAG-SCROLL ON FILM TRACK
  ───────────────────────────────────────────── */
  const trackWrapper = document.getElementById('film-track-wrapper');
  let isDragging = false, dragStart = 0, scrollLeft = 0;

  trackWrapper.addEventListener('mousedown', e => {
    isDragging = true;
    dragStart = e.pageX - trackWrapper.offsetLeft;
    scrollLeft = trackWrapper.scrollLeft;
    trackWrapper.style.userSelect = 'none';
  });
  window.addEventListener('mouseup', () => {
    isDragging = false;
    trackWrapper.style.userSelect = '';
  });
  trackWrapper.addEventListener('mousemove', e => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - trackWrapper.offsetLeft;
    const walk = (x - dragStart) * 1.4;
    trackWrapper.scrollLeft = scrollLeft - walk;
  });

  // Touch drag
  let touchStart = 0;
  trackWrapper.addEventListener('touchstart', e => {
    touchStart = e.touches[0].pageX;
    scrollLeft = trackWrapper.scrollLeft;
  }, { passive: true });
  trackWrapper.addEventListener('touchmove', e => {
    const diff = touchStart - e.touches[0].pageX;
    trackWrapper.scrollLeft = scrollLeft + diff;
  }, { passive: true });

  /* ─────────────────────────────────────────────
     10. CINEMATIC PAGE LOAD FADE
  ───────────────────────────────────────────── */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 1.2s ease';
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.body.style.opacity = '1';
    }, 60);
  });

  /* ─────────────────────────────────────────────
     11. AMBIENT PROJECTOR SOUND (synthetic)
         Creates subtle projector-tick effect via
         Web Audio API — no file needed
  ───────────────────────────────────────────── */
  let projAudioCtx = null;

  function startProjectorSound() {
    if (projAudioCtx) return;
    try {
      projAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const masterGain = projAudioCtx.createGain();
      masterGain.gain.value = 0.035;
      masterGain.connect(projAudioCtx.destination);

      function tick() {
        const buf = projAudioCtx.createBuffer(1, projAudioCtx.sampleRate * 0.04, projAudioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
        }
        const src = projAudioCtx.createBufferSource();
        src.buffer = buf;
        const filter = projAudioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 800 + Math.random() * 400;
        src.connect(filter);
        filter.connect(masterGain);
        src.start();
        setTimeout(tick, 95 + Math.random() * 30);
      }
      tick();
    } catch (e) { /* AudioContext not supported */ }
  }

  // Start projector sound on first user interaction
  document.addEventListener('click', startProjectorSound, { once: true });
  document.addEventListener('touchstart', startProjectorSound, { once: true });

})();