/* ==========================================================
   GLOBAL IMAGE MODAL & IPSUM FUNCTIONS
========================================================== */
let currentImages = [];
let currentIndex = 0;
let currentCredits = [];

function filenameFromPath(path) {
  try {
    const name = path.split('/').pop() || path;
    return name.replace(/\.(png|jpg|jpeg|gif|webp|svg|pdf)$/i, '').replace(/[_-]/g, ' ');
  } catch {
    return path;
  }
}

function openImage(images, index, credits = []) {
  currentImages = images;
  currentIndex = index;
  currentCredits = Array.isArray(credits) ? credits : [];

  const img = document.getElementById('modalImage');
  const caption = document.getElementById('imageCaption');
  const modal = document.getElementById('imageModal');
  if (!img || !caption || !modal) return;

  img.src = images[index];
  img.style.opacity = 1;

  const creditText = currentCredits[index] && currentCredits[index].trim()
    ? currentCredits[index]
    : filenameFromPath(images[index]);
  caption.textContent = creditText;

  modal.classList.add('active');
}

function closeImage() {
  const modal = document.getElementById('imageModal');
  if (modal) modal.classList.remove('active');
}

function transitionImage(updateFn) {
  const img = document.getElementById('modalImage');
  if (!img) return;
  img.style.opacity = 0;

  setTimeout(() => {
    updateFn();
    img.style.opacity = 1;
  }, 250);
}

function prevImage(event) {
  if (event) event.stopPropagation();
  if (currentImages.length <= 1) return;

  transitionImage(() => {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    const newSrc = currentImages[currentIndex];
    document.getElementById('modalImage').src = newSrc;

    const creditText = currentCredits[currentIndex] && currentCredits[currentIndex].trim()
      ? currentCredits[currentIndex]
      : filenameFromPath(newSrc);
    document.getElementById('imageCaption').textContent = creditText;
  });
}

function nextImage(event) {
  if (event) event.stopPropagation();
  if (currentImages.length <= 1) return;

  transitionImage(() => {
    currentIndex = (currentIndex + 1) % currentImages.length;
    const newSrc = currentImages[currentIndex];
    document.getElementById('modalImage').src = newSrc;

    const creditText = currentCredits[currentIndex] && currentCredits[currentIndex].trim()
      ? currentCredits[currentIndex]
      : filenameFromPath(newSrc);
    document.getElementById('imageCaption').textContent = creditText;
  });
}

const wordsRaw = `kitchen Kellog's no-more-empty-ever hay-bales pantry cupboard shelf box packaging grocery aisle supermarket home table counter family household breakfast table dining morning light quiet morning busy morning morning breakfast time early sunrise routine schedule daily consistency repetition ritual start-of-day first-meal beginning kickoff launch habit cycle rhythm structure hunger fullness energy fatigue morning grogginess wake-up start reset recharge fuel productivity focus clarity strength endurance stamina alertness readiness preparation momentum drive motivation comfort routine habit morning ritual reliability dependability trust familiarity nostalgia childhood adulthood maturity responsibility balance compromise duality discipline control restraint reward indulgence satisfaction completeness fullness calm grounded stable steady predictable reassuring safe practical sensible fiber whole grain digestion gut health fullness satiety sustained energy slow-release complex carbs nutrition wholesome hearty balanced fuel stamina metabolism regularity clean eating simple ingredients natural plant-based grain-based wheat-based healthy choice better-for-you functional food breakfast fuel energizing sustaining filling appetite control hunger satisfied complete nourishment frosted sugar glaze coating sweet sugary icing drizzle dusted glazed-top dual-sided contrast sweet-meets-wheat indulgence treat dessert-like subtle sweetness balance flavor sugary crunch sweetness burst milk bowl spoon breakfast bite chew crunch soak soften absorb soggy crispness snap crackle dissolve melt hydration dunk float sink layer coat drip pour splash stir swirl gulp munch nibble chomp bite-sized mouthfeel texture satisfaction fullness heaviness density chewiness softness contrast crunch-to-soft transition wheat whole grain biscuit square block shredded layered woven compressed stacked compact dense hearty grainy fibrous bran cereal flakes clusters nuggets pillows chunks squares minis bite-sized rustic natural earthy golden tan brown textured rough ridged flaky crisp crunchy dry absorbent porous sponge-like rigid sturdy thick solid blocky uniform Heaven-sent I'm-gonna-burst repetitive modular stackable geometric cube brick tile grid pattern`;
const wordList = wordsRaw.split(/\s+/);

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateSentence(minWords = 8, maxWords = 20) {
  const length = getRandomInt(minWords, maxWords);
  const sentenceWords = [];
  for (let i = 0; i < length; i++) {
    sentenceWords.push(wordList[getRandomInt(0, wordList.length - 1)]);
  }
  const sentence = sentenceWords.join(" ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
}

function generateParagraph(minSentences = 3, maxSentences = 6) {
  const numSentences = getRandomInt(minSentences, maxSentences);
  const sentences = [];
  for (let i = 0; i < numSentences; i++) {
    sentences.push(generateSentence());
  }
  return sentences.join(" ");
}

function generateMiniWheatsIpsum() {
  const inputEl = document.getElementById("ipsum-paragraphs");
  const outputEl = document.getElementById("ipsum-output");
  if (!inputEl || !outputEl) return;

  let n = parseInt(inputEl.value, 10);
  if (isNaN(n) || n < 1) n = 1;
  if (n > 20) n = 20;

  const paragraphs = [];
  for (let i = 0; i < n; i++) {
    paragraphs.push(generateParagraph());
  }

  outputEl.innerText = paragraphs.join("\n\n");
}

/* ==========================================================
   DOM READY INITIALIZATION
========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 0. Scroll reveal: animate .reveal elements only when they enter view,
  // once, staggered by --i. Without JS / with reduced motion, CSS shows them.
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 0b. Highlight active nav link based on current URL filename
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const campaignPages = ['mini-wheats.html', 'print-campaign.html', '360-campaign.html', 'hinge-video.html', 'hot-hands.html'];
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href') || '';
    const linkPage = href.split('#')[0].split('/').pop();
    const isWorkLink = href.includes('#campaigns');
    const matches = linkPage === currentPage || (currentPage === '' && linkPage === 'index.html');
    const isCampaignWork = isWorkLink && campaignPages.includes(currentPage);
    if (matches || isCampaignWork) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  // 1. Swipe support on image modal
  const imageModal = document.getElementById('imageModal');
  if (imageModal) {
    let touchStartX = 0;
    imageModal.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    imageModal.addEventListener('touchend', e => {
      const touchEndX = e.changedTouches[0].screenX;
      const threshold = 50;
      if (touchEndX < touchStartX - threshold) nextImage();
      if (touchEndX > touchStartX + threshold) prevImage();
    }, { passive: true });
  }

  // 2. Keyboard navigation for image modal
  document.addEventListener('keydown', e => {
    if (!imageModal || !imageModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeImage();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  // 3. Campaign Carousel
  const track = document.querySelector('.campaign-carousel .carousel-track');
  const prevBtn = document.querySelector('.campaign-arrow.prev');
  const nextBtn = document.querySelector('.campaign-arrow.next');
  if (track && prevBtn && nextBtn) {
    const slides = Array.from(track.children);
    let currentSlide = 0;
    const updateCarousel = () => {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
    };
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateCarousel();
    });
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateCarousel();
    });
  }

  // 4. Phone Carousel
  const phoneTrack = document.querySelector('.phone-carousel-track');
  const phonePrev = document.querySelector('.phone-arrow.prev');
  const phoneNext = document.querySelector('.phone-arrow.next');
  if (phoneTrack && phonePrev && phoneNext) {
    const phoneSlides = Array.from(phoneTrack.children);
    let phoneIndex = 0;
    const updatePhoneCarousel = () => {
      phoneTrack.style.transform = `translateX(-${phoneIndex * 100}%)`;
    };
    phonePrev.addEventListener('click', () => {
      phoneIndex = (phoneIndex - 1 + phoneSlides.length) % phoneSlides.length;
      updatePhoneCarousel();
    });
    phoneNext.addEventListener('click', () => {
      phoneIndex = (phoneIndex + 1) % phoneSlides.length;
      updatePhoneCarousel();
    });
  }

  // 5. Filing Cabinet (Hover + Mobile Click support)
  const cabinet = document.getElementById('cabinet');
  const drawers = document.querySelectorAll('.drawer');
  const folders = document.querySelectorAll('.folder');
  const activeDrawer = document.querySelector('.drawer[data-drawer="1"]');

  function openCabinet() {
    if (!cabinet || !activeDrawer) return;
    cabinet.classList.add('zoom');
    drawers.forEach(drawer => drawer.classList.remove('open'));
    activeDrawer.classList.add('open');
  }

  function closeCabinet() {
    if (!cabinet) return;
    drawers.forEach(drawer => drawer.classList.remove('open'));
    cabinet.classList.remove('zoom');
  }

  if (cabinet) {
    cabinet.addEventListener('mouseenter', openCabinet);
    cabinet.addEventListener('mouseleave', closeCabinet);
    cabinet.addEventListener('click', () => {
      if (cabinet.classList.contains('zoom')) {
        closeCabinet();
      } else {
        openCabinet();
      }
    });
  }

  folders.forEach(folder => {
    folder.addEventListener('click', e => {
      e.stopPropagation();
      if (folder.dataset.pdf) {
        window.open(folder.dataset.pdf, '_blank', 'noopener,noreferrer');
      }
    });
  });

  // 6. Mini Wheats Ipsum & Floaters
  const miniWheatsBrand = document.querySelector('#frosted-mini-wheats .brand');
  if (miniWheatsBrand) {
    generateMiniWheatsIpsum();
    const floaterCount = 10;
    for (let i = 0; i < floaterCount; i++) {
      const img = document.createElement('img');
      img.src = 'static/images/MiniWheats/MiniWheat.png';
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.className = 'mini-wheat-floater';
      img.style.width = '200px';
      img.style.height = 'auto';

      if (Math.random() > 0.5) {
        img.style.left = Math.floor(Math.random() * 15) + '%';
      } else {
        img.style.right = Math.floor(Math.random() * 15) + '%';
      }

      img.style.top = Math.floor(Math.random() * 85) + '%';
      img.style.animationDuration = (10 + Math.random() * 10) + 's';
      img.style.animationDelay = '-' + (Math.random() * 10) + 's';

      miniWheatsBrand.appendChild(img);
    }
  }

  // 7. Fire Cursor & Hydrant Toggle
  (function initFireCursor() {
    const canvas = document.getElementById('fireCursorCanvas');
    if (!canvas) {
      // Idle pause: a full-screen canvas running at 60fps while nobody moves
    // the mouse is pure battery/CPU burn. Stop after 2.5s idle, resume on move.
    let idleTimer = null;
    function armIdleTimer() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { running = false; cancelAnimationFrame(rafId); }, 2500);
    }
    function wakeFromIdle() {
      if (!window.isFireCursorActive) return;
      if (!running) {
        running = true;
        lastFrame = performance.now();
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      }
      armIdleTimer();
    }

    window.isFireCursorActive = false;
      window.startFireCursor = () => {};
      window.stopFireCursor = () => {};
      return;
    }

    const DPR = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1)); // cap DPR: 2x/3x screens were doing 4-9x the work
    const ctx = canvas.getContext('2d');

    const config = {
      desktopOnly: true,
      maxFlameParticles: 90,
      maxSingeMarks: 40,
      emission: 5,
      singeEveryNFrames: 6,
      followLerp: 0.22,
      fire: {
        gravity: -0.02,
        drag: 0.985,
        baseRadius: 3.8,
        radiusJitter: 2.2,
        lifeMin: 420,
        lifeMax: 820,
        colors: [
          { stop: 0.00, rgba: 'rgba(255,250,180,1)' },
          { stop: 0.40, rgba: 'rgba(255,200,90,0.9)' },
          { stop: 0.75, rgba: 'rgba(255,120,40,0.75)' },
          { stop: 1.00, rgba: 'rgba(200,40,20,0.0)' }
        ]
      },
      singe: {
        lifeMin: 2200,
        lifeMax: 3400,
        radiusMin: 6,
        radiusMax: 18,
        color: 'rgba(35, 25, 20, 0.22)',
        composite: 'multiply'
      }
    };

    const prefersReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    let vw = 0, vh = 0;
    let running = false;
    let rafId = null;
    let frameCount = 0;
    let lastFrame = 0;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const flameAnchor = { x: mouse.x, y: mouse.y };
    let flames = [];
    let singeMarks = [];
    let onResize, onMouseMove, onBlur, onFocus;

    function resize() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.style.width = vw + 'px';
      canvas.style.height = vh + 'px';
      canvas.width = Math.floor(vw * DPR);
      canvas.height = Math.floor(vh * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function isInteractive(el) {
      if (!el) return false;
      return el.closest('input, textarea, select, [contenteditable="true"], iframe');
    }

    function spawnFlame(x, y) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.8;
      const speed = 0.6 + Math.random() * 1.6;
      const life = config.fire.lifeMin + Math.random() * (config.fire.lifeMax - config.fire.lifeMin);
      const radius = config.fire.baseRadius + (Math.random() - 0.5) * config.fire.radiusJitter;
      flames.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life, age: 0, r: Math.max(0.6, radius) });
      if (flames.length > config.maxFlameParticles) flames.shift();
    }

    function spawnSinge(x, y) {
      const life = config.singe.lifeMin + Math.random() * (config.singe.lifeMax - config.singe.lifeMin);
      const radius = config.singe.radiusMin + Math.random() * (config.singe.radiusMax - config.singe.radiusMin);
      singeMarks.push({ x, y, life, age: 0, r: radius });
      if (singeMarks.length > config.maxSingeMarks) singeMarks.shift();
    }

    function drawFlame(p) {
      const t = p.age / p.life;
      const fade = Math.max(0, 1 - t);
      const radius = p.r * (1 + t * 1.4);
      const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
      config.fire.colors.forEach(c => grd.addColorStop(c.stop, c.rgba));
      ctx.globalAlpha = fade;
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawSinge(s) {
      const t = s.age / s.life;
      const alpha = Math.max(0, (1 - t)) * 0.65;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = config.singe.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    function loop(now) {
      if (!running) return;
      rafId = requestAnimationFrame(loop);

      const dt = Math.min(64, now - lastFrame);
      lastFrame = now;
      frameCount++;

      flameAnchor.x += (mouse.x - flameAnchor.x) * config.followLerp;
      flameAnchor.y += (mouse.y - flameAnchor.y) * config.followLerp;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 0.08;
      ctx.fillRect(0, 0, vw, vh);

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      if (frameCount % config.singeEveryNFrames === 0) {
        spawnSinge(flameAnchor.x, flameAnchor.y);
      }

      ctx.globalCompositeOperation = config.singe.composite;
      for (let i = singeMarks.length - 1; i >= 0; i--) {
        const s = singeMarks[i];
        s.age += dt;
        if (s.age >= s.life) {
          singeMarks.splice(i, 1);
          continue;
        }
        drawSinge(s);
      }

      for (let i = 0; i < config.emission; i++) spawnFlame(flameAnchor.x, flameAnchor.y);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = flames.length - 1; i >= 0; i--) {
        const p = flames[i];
        p.vx *= config.fire.drag;
        p.vy = (p.vy + config.fire.gravity) * config.fire.drag;
        p.x += p.vx;
        p.y += p.vy;
        p.age += dt;
        if (p.age >= p.life) {
          flames.splice(i, 1);
          continue;
        }
        drawFlame(p);
      }

      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(255,255,230,0.9)';
      ctx.beginPath();
      ctx.arc(flameAnchor.x, flameAnchor.y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    window.isFireCursorActive = false;

    window.startFireCursor = function () {
      if (prefersReduceMotion || (config.desktopOnly && isTouch)) {
        window.isFireCursorActive = false;
        return;
      }
      if (window.isFireCursorActive) return;

      flames = [];
      singeMarks = [];
      frameCount = 0;
      lastFrame = performance.now();

      canvas.style.display = 'block';
      resize();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      onResize = () => resize();
      window.addEventListener('resize', onResize, { passive: true });

      onMouseMove = (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        wakeFromIdle();
        if (isInteractive(e.target)) {
          document.body.classList.remove('fire-cursor-enabled');
        } else {
          document.body.classList.add('fire-cursor-enabled');
        }
      };
      window.addEventListener('mousemove', onMouseMove, { passive: true });

      onBlur = () => { running = false; };
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) { running = false; cancelAnimationFrame(rafId); }
        else wakeFromIdle();
      });
      onFocus = () => {
        if (window.isFireCursorActive) {
          running = true;
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(loop);
        }
      };
      window.addEventListener('blur', onBlur);
      window.addEventListener('focus', onFocus);

      running = true;
      window.isFireCursorActive = true;
      document.body.classList.add('fire-cursor-enabled');
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(loop);
    };

    window.stopFireCursor = function () {
      if (!window.isFireCursorActive) return;

      window.isFireCursorActive = false;
      running = false;

      if (onResize) window.removeEventListener('resize', onResize);
      if (onMouseMove) window.removeEventListener('mousemove', onMouseMove);
      if (onBlur) window.removeEventListener('blur', onBlur);
      if (onFocus) window.removeEventListener('focus', onFocus);

      document.body.classList.remove('fire-cursor-enabled');
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = 'none';
    };

    window.startFireCursor();
  })();

  // 8. Hydrant Button Sync
  const hydrantImg = document.querySelector('#hydrant img');
  if (hydrantImg) {
    const updateHydrantIcon = () => {
      hydrantImg.src = window.isFireCursorActive
        ? 'static/icons/hydrant-128.png'
        : 'static/icons/hydrantWater-128.png';
    };
    updateHydrantIcon();

    hydrantImg.addEventListener('click', () => {
      if (window.isFireCursorActive) {
        window.stopFireCursor();
      } else {
        window.startFireCursor();
      }
      updateHydrantIcon();
    });
  }

  // 9. Portrait Canvas Burn Effect (Home page only)
  (function initPortraitBurn() {
    const canvas = document.getElementById('burnCanvas');
    const container = document.getElementById('profilePicContainer');
    const img = document.getElementById('joseph-img');
    if (!canvas || !img || !container) return;

    const ctx = canvas.getContext('2d');
    let animationId = null;
    let isHovering = false;
    let burns = [];
    let resetTimeoutId = null;
    let lastMouseX = null;
    let lastMouseY = null;

    function resizeCanvas() {
      const resolutionScale = 3;
      if (img.naturalWidth) {
        canvas.width = Math.floor(img.naturalWidth / resolutionScale);
        canvas.height = Math.floor(img.naturalHeight / resolutionScale);
      } else {
        canvas.width = Math.floor(1667 / resolutionScale);
        canvas.height = Math.floor(2500 / resolutionScale);
      }
      if (burns.length === 0) drawPristine();
      else drawBurn();
    }

    if (img.complete) resizeCanvas();
    else img.onload = resizeCanvas;

    window.addEventListener('resize', resizeCanvas);

    function drawPristine() {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    }

    function buildJaggedPath(ctx, b, radiusOffset) {
      ctx.beginPath();
      const pts = [];
      for (let i = 0; i < 16; i++) {
        const angle = i * (Math.PI * 2) / 16;
        const r = (b.radius * b.speeds[i]) + radiusOffset;
        pts.push({ x: b.x + Math.cos(angle) * r, y: b.y + Math.sin(angle) * r });
      }
      ctx.moveTo((pts[0].x + pts[15].x) / 2, (pts[0].y + pts[15].y) / 2);
      for (let i = 0; i < 16; i++) {
        const nextI = (i + 1) % 16;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[nextI].x) / 2, (pts[i].y + pts[nextI].y) / 2);
      }
    }

    function drawBurn() {
      const maxRad = Math.max(canvas.width, canvas.height) * 2.5;
      const isFullyBurned = burns.length > 0 && burns.every(b => b.radius >= maxRad);

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!isFullyBurned && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }

      if (burns.length === 0) return;

      if (isFullyBurned) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        return;
      }

      const scale = canvas.width / 300;

      ctx.globalCompositeOperation = 'source-over';
      burns.forEach(b => {
        if (b.radius >= maxRad) return;
        const flicker = Math.random() * 10 * scale;
        const grad = ctx.createRadialGradient(b.x, b.y, Math.max(0, b.radius - 40 * scale), b.x, b.y, b.radius + flicker + 20 * scale);

        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(0.3, 'rgba(0, 0, 0, 0.8)');
        grad.addColorStop(0.6, 'rgba(255, 0, 0, 0.8)');
        grad.addColorStop(0.8, 'rgba(255, 100, 0, 0.9)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        buildJaggedPath(ctx, b, flicker);
        ctx.fill();

        for (let i = 0; i < 20; i++) {
          const angle = Math.random() * Math.PI * 2;
          const slice = Math.floor((angle / (Math.PI * 2)) * 16) % 16;
          const r = (b.radius * b.speeds[slice]) + (Math.random() * 30 * scale);
          const ex = b.x + Math.cos(angle) * r;
          const ey = b.y + Math.sin(angle) * r;

          if (ex >= 0 && ey >= 0 && ex <= canvas.width && ey <= canvas.height) {
            ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,0,0,0.8)' : 'rgba(255,150,0,0.9)';
            ctx.beginPath();
            ctx.arc(ex, ey, (Math.random() * 3 + 1) * scale, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      ctx.globalCompositeOperation = 'destination-out';
      burns.forEach(b => {
        if (b.radius <= 0) return;
        buildJaggedPath(ctx, b, 0);
        ctx.fill();
      });
    }

    function checkReset() {
      if (burns.length === 0) return;
      const maxRad = Math.max(canvas.width, canvas.height) * 2.5;
      const anyActive = burns.some(b => b.radius < maxRad);

      if (!anyActive) {
        if (!resetTimeoutId) {
          resetTimeoutId = setTimeout(() => {
            burns = [];
            drawPristine();
            resetTimeoutId = null;

            if (animationId) {
              cancelAnimationFrame(animationId);
              animationId = null;
            }

            if (isHovering && lastMouseX !== null && lastMouseY !== null) {
              spawnBurn(lastMouseX, lastMouseY);
            }
          }, 3000);
        }
      } else if (resetTimeoutId) {
        clearTimeout(resetTimeoutId);
        resetTimeoutId = null;
      }
    }

    function animate() {
      if (burns.length === 0) {
        animationId = null;
        return;
      }

      const maxRad = Math.max(canvas.width, canvas.height) * 2.5;
      const domToCanvasScale = canvas.width / container.clientWidth;
      const pixelsPerMs = (96 * domToCanvasScale) / 3000;
      const now = performance.now();

      burns.forEach(b => {
        const elapsed = now - b.startTime;
        b.radius = Math.min(maxRad, Math.max(0, elapsed * pixelsPerMs));
      });

      drawBurn();
      checkReset();

      if (burns.length === 0) {
        animationId = null;
        return;
      }

      animationId = requestAnimationFrame(animate);
    }

    function spawnBurn(mx, my) {
      const speeds = Array.from({ length: 16 }, () => 0.7 + Math.random() * 0.6);
      burns.push({ x: mx, y: my, radius: 0, startTime: performance.now(), speeds });
      if (!animationId) animationId = requestAnimationFrame(animate);
    }

    canvas.addEventListener('mouseenter', (e) => {
      if (!window.isFireCursorActive) return;
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
      isHovering = true;

      const rect = canvas.getBoundingClientRect();
      lastMouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
      lastMouseY = (e.clientY - rect.top) * (canvas.height / rect.height);

      spawnBurn(lastMouseX, lastMouseY);

      const pixelsPerMs = (96 * (canvas.width / container.clientWidth)) / 3000;
      const now = performance.now();
      burns.forEach(b => {
        b.startTime = now - (b.radius / pixelsPerMs);
      });
    });

    canvas.addEventListener('mousemove', (e) => {
      if (!window.isFireCursorActive || !isHovering) return;

      const rect = canvas.getBoundingClientRect();
      lastMouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
      lastMouseY = (e.clientY - rect.top) * (canvas.height / rect.height);

      if (Math.random() > 0.8) {
        spawnBurn(lastMouseX, lastMouseY);
      }
    });

    canvas.addEventListener('mouseleave', () => {
      isHovering = false;
      lastMouseX = null;
      lastMouseY = null;
    });
  })();
});
