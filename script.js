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
  const campaignPages = ['mini-wheats.html', 'husqvarna.html', 'a-and-w.html', 'arm-and-hammer.html', 'babbel-business.html', 'harley-davidson.html'];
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

  // 4. Phone Carousel (Arm & Hammer ads: arrows, swipe, dots, keyboard)
  const phoneTrack = document.querySelector('.phone-carousel-track');
  const phonePrev = document.querySelector('.phone-arrow.prev');
  const phoneNext = document.querySelector('.phone-arrow.next');
  const phoneViewport = document.getElementById('ahViewport');
  const phoneEl = document.querySelector('.phone');
  const phoneDots = Array.from(document.querySelectorAll('.phone-dot'));
  const phoneCaption = document.getElementById('phoneCaption');
  const phoneLikeBtn = document.querySelector('.story-like');
  const phoneLikes = document.getElementById('phoneLikes');
  const phoneShareBtn = document.querySelector('.story-share');
  const copyToast = document.getElementById('copyToast');
  // NOTE: only runs on the Arm & Hammer page — the global selectors above
  // would otherwise also match the Husqvarna phone on its own page.
  if (phoneViewport && phoneTrack && phonePrev && phoneNext) {
    const phoneSlides = Array.from(phoneTrack.children);
    const phoneCaptions = [
      'Remember the bacon, not the grease.',
      'Think of the campfire, not the smoke.',
      'Reminisce the finger, not the prints.',
      'It\u2019s about the fudge, not the smear.',
      'Recall the kitty, not the litter.',
      'Forget the mud, remember the run.'
    ];
    let phoneIndex = 0;
    const updatePhoneCarousel = () => {
      phoneTrack.style.transform = `translateX(-${phoneIndex * 100}%)`;
      phoneDots.forEach((d, i) => d.classList.toggle('active', i === phoneIndex));
      if (phoneCaption) phoneCaption.textContent = phoneCaptions[phoneIndex] || '';
    };
    const goPhone = (i) => {
      phoneIndex = (i + phoneSlides.length) % phoneSlides.length;
      updatePhoneCarousel();
    };
    phonePrev.addEventListener('click', () => goPhone(phoneIndex - 1));
    phoneNext.addEventListener('click', () => goPhone(phoneIndex + 1));
    phoneDots.forEach((d) => d.addEventListener('click', () => goPhone(Number(d.dataset.i))));
    // swipe: drag the image area left / right (a plain click still burns)
    if (phoneViewport) {
      // never let the browser start a native drag on the ad images — a native
      // drag swallows the pointerup the swipe needs to finish.
      phoneViewport.addEventListener('dragstart', (e) => e.preventDefault());
      let swipeStartX = null;
      phoneViewport.addEventListener('pointerdown', (e) => {
        swipeStartX = e.clientX;
        phoneViewport.classList.add('dragging');
      });
      phoneViewport.addEventListener('pointermove', (e) => {
        if (swipeStartX === null) return;
        if (Math.abs(e.clientX - swipeStartX) > 8) phoneViewport.classList.add('dragging');
      });
      // NOTE: pointerup/cancel listen on window, not the viewport — a swipe
      // often ends outside the phone (past the edge, or on an arrow), and
      // releasing there used to drop the swipe entirely.
      const endSwipe = (e) => {
        if (swipeStartX === null) return;
        const dx = e.clientX - swipeStartX;
        swipeStartX = null;
        phoneViewport.classList.remove('dragging');
        if (Math.abs(dx) > 50) goPhone(phoneIndex + (dx < 0 ? 1 : -1));
      };
      window.addEventListener('pointerup', endSwipe);
      window.addEventListener('pointercancel', () => {
        swipeStartX = null;
        phoneViewport.classList.remove('dragging');
      });
    }
    // keyboard arrows when the phone has focus
    if (phoneEl) {
      phoneEl.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); goPhone(phoneIndex - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); goPhone(phoneIndex + 1); }
      });
    }
    // like toggle
    if (phoneLikeBtn && phoneLikes) {
      let liked = false;
      phoneLikeBtn.addEventListener('click', () => {
        liked = !liked;
        phoneLikeBtn.classList.toggle('liked', liked);
        phoneLikeBtn.setAttribute('aria-pressed', String(liked));
        phoneLikes.textContent = liked ? '1,205 likes' : '1,204 likes';
      });
    }
    // share copies the page link
    if (phoneShareBtn && copyToast) {
      let toastTimer = null;
      phoneShareBtn.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(window.location.href); } catch (err) { /* clipboard unavailable */ }
        copyToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => copyToast.classList.remove('show'), 1600);
      });
    }
    updatePhoneCarousel();
  }

  // 4b. Phone Carousel — Husqvarna videos (same pattern as A&H, plus video play/pause)
  const hqViewport = document.getElementById('hqViewport');
  const hqTrack = hqViewport ? hqViewport.querySelector('.phone-carousel-track') : null;
  const hqWrapper = document.getElementById('hqWrapper');
  const hqPhoneEl = document.getElementById('hqPhone');
  const hqPrev = hqWrapper ? hqWrapper.querySelector('.phone-arrow.prev') : null;
  const hqNext = hqWrapper ? hqWrapper.querySelector('.phone-arrow.next') : null;
  const hqDots = hqPhoneEl ? Array.from(hqPhoneEl.querySelectorAll('.phone-dot')) : [];
  const hqCaption = document.getElementById('hqCaption');
  const hqLikeBtn = hqPhoneEl ? hqPhoneEl.querySelector('.story-like') : null;
  const hqLikes = document.getElementById('hqLikes');
  const hqShareBtn = hqPhoneEl ? hqPhoneEl.querySelector('.story-share') : null;
  const hqCopyToast = document.getElementById('hqCopyToast');
  if (hqViewport && hqTrack && hqPrev && hqNext) {
    const hqSlides = Array.from(hqTrack.children);
    const hqCaptions = [
      'Make it quick.',
      'Make it quick.'
    ];
    let hqIndex = 0;
    const hqVideos = hqSlides.map((slide) => slide.querySelector('.phone-video'));
    const stopAllVideos = () => {
      hqVideos.forEach((v, i) => {
        if (!v) return;
        v.pause();
        v.currentTime = 0;
        hqSlides[i].classList.remove('playing', 'paused');
      });
    };
    const updateHqCarousel = () => {
      hqTrack.style.transform = `translateX(-${hqIndex * 100}%)`;
      hqDots.forEach((d, i) => d.classList.toggle('active', i === hqIndex));
      if (hqCaption) hqCaption.textContent = hqCaptions[hqIndex] || '';
    };
    const goHq = (i) => {
      stopAllVideos();
      hqIndex = (i + hqSlides.length) % hqSlides.length;
      updateHqCarousel();
    };
    hqPrev.addEventListener('click', () => goHq(hqIndex - 1));
    hqNext.addEventListener('click', () => goHq(hqIndex + 1));
    hqDots.forEach((d) => d.addEventListener('click', () => goHq(Number(d.dataset.i))));
    // swipe: same pattern as A&H (window pointerup so releasing outside the phone still counts)
    hqViewport.addEventListener('dragstart', (e) => e.preventDefault());
    let hqSwipeStartX = null;
    hqViewport.addEventListener('pointerdown', (e) => {
      hqSwipeStartX = e.clientX;
      hqViewport.classList.add('dragging');
    });
    hqViewport.addEventListener('pointermove', (e) => {
      if (hqSwipeStartX === null) return;
      if (Math.abs(e.clientX - hqSwipeStartX) > 8) hqViewport.classList.add('dragging');
    });
    const endHqSwipe = (e) => {
      if (hqSwipeStartX === null) return;
      const dx = e.clientX - hqSwipeStartX;
      hqSwipeStartX = null;
      hqViewport.classList.remove('dragging');
      if (Math.abs(dx) > 50) goHq(hqIndex + (dx < 0 ? 1 : -1));
    };
    window.addEventListener('pointerup', endHqSwipe);
    window.addEventListener('pointercancel', () => {
      hqSwipeStartX = null;
      hqViewport.classList.remove('dragging');
    });
    // keyboard arrows when the phone has focus
    if (hqPhoneEl) {
      hqPhoneEl.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); goHq(hqIndex - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); goHq(hqIndex + 1); }
      });
    }
    // video play / pause: poster burns, video plays once started
    hqSlides.forEach((slide, i) => {
      const video = hqVideos[i];
      const playBtn = slide.querySelector('.video-play-btn');
      if (!video) return;
      video.addEventListener('play', () => {
        slide.classList.add('playing');
        slide.classList.remove('paused');
      });
      video.addEventListener('pause', () => {
        slide.classList.remove('playing');
        slide.classList.add('paused');
      });
      if (playBtn) playBtn.addEventListener('click', () => video.play());
      video.addEventListener('click', () => {
        if (video.paused) video.play();
        else video.pause();
      });
    });
    // like toggle
    if (hqLikeBtn && hqLikes) {
      let hqLiked = false;
      hqLikeBtn.addEventListener('click', () => {
        hqLiked = !hqLiked;
        hqLikeBtn.classList.toggle('liked', hqLiked);
        hqLikeBtn.setAttribute('aria-pressed', String(hqLiked));
        hqLikes.textContent = hqLiked ? '2,319 likes' : '2,318 likes';
      });
    }
    // share copies the page link
    if (hqShareBtn && hqCopyToast) {
      let hqToastTimer = null;
      hqShareBtn.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(window.location.href); } catch (err) { /* clipboard unavailable */ }
        hqCopyToast.classList.add('show');
        clearTimeout(hqToastTimer);
        hqToastTimer = setTimeout(() => hqCopyToast.classList.remove('show'), 1600);
      });
    }
    updateHqCarousel();
  }

  // 4c. Inline landscape video execution — Mini Wheats "Fill Wisely".
  // Same poster + play-button pattern as the phone videos, but a single
  // wide 16:9 frame, no carousel. Only runs on the Mini Wheats page.
  (function () {
    const mwFrame = document.getElementById('mwVideoFrame');
    if (!mwFrame) return;
    const mwVideo = mwFrame.querySelector('.phone-video');
    const mwPlayBtn = mwFrame.querySelector('.video-play-btn');
    if (!mwVideo || !mwPlayBtn) return;
    mwPlayBtn.addEventListener('click', () => { mwVideo.play(); });
    mwVideo.addEventListener('click', () => {
      if (mwVideo.paused) mwVideo.play(); else mwVideo.pause();
    });
    mwVideo.addEventListener('play', () => {
      mwFrame.classList.add('playing');
      mwFrame.classList.remove('paused');
    });
    mwVideo.addEventListener('pause', () => {
      mwFrame.classList.add('paused');
      mwFrame.classList.remove('playing');
    });
  })();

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
      // Wrapper floats (animation + position live here) so the wheat and its
      // burn canvas move together; the img itself just sits inside it.
      const wrap = document.createElement('span');
      wrap.className = 'mini-wheat-floater-wrap';
      wrap.setAttribute('aria-hidden', 'true');

      if (Math.random() > 0.5) {
        wrap.style.left = Math.floor(Math.random() * 15) + '%';
      } else {
        wrap.style.right = Math.floor(Math.random() * 15) + '%';
      }

      wrap.style.top = Math.floor(Math.random() * 85) + '%';
      wrap.style.animationDuration = (10 + Math.random() * 10) + 's';
      wrap.style.animationDelay = '-' + (Math.random() * 10) + 's';

      // Ribcage underneath, cut into the wheat's own shape: burning the
      // wheat away reveals the ribs, the same way the portrait reveals the
      // skeleton on the home page.
      const rib = document.createElement('img');
      rib.src = 'static/images/MiniWheats/MiniWheatRibcage.png';
      rib.alt = '';
      rib.className = 'mini-wheat-ribcage';
      wrap.appendChild(rib);

      const img = document.createElement('img');
      img.src = 'static/images/MiniWheats/MiniWheat.png';
      img.alt = '';
      img.className = 'mini-wheat-floater';
      img.style.width = '200px';
      img.style.height = 'auto';
      // Hidden: it only sizes the wrapper and feeds the burn canvas, which
      // is the wheat the user actually sees.
      img.style.visibility = 'hidden';

      wrap.appendChild(img);
      miniWheatsBrand.appendChild(wrap);

      // Each floating wheat burns away to the ribcage on hover/tap, and only
      // the wheat itself burns — never the transparent square around it.
      const addFloaterBurn = () => {
        const canvas = document.createElement('canvas');
        canvas.className = 'burn-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        wrap.appendChild(canvas);
        attachBurnEffect({ canvas, source: img, container: wrap, maskToSource: true });
      };
      if (img.complete) addFloaterBurn();
      else img.addEventListener('load', addFloaterBurn);
    }
  }

  // 7. Fire Cursor & Hydrant Toggle
  (function initFireCursor() {
    const canvas = document.getElementById('fireCursorCanvas');
    if (!canvas) {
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
    const isTouch = window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches;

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

    // Idle pause: a full-screen canvas running at 60fps while nobody moves
    // the mouse is pure battery/CPU burn. Stop after 2.5s idle, resume on move.
    // Clear the canvas when going idle: otherwise the singe marks drawn
    // at the last hover point freeze on screen and never fade, leaving a
    // faint grey spot behind even after the picture itself has healed.
    let idleTimer = null;
    function armIdleTimer() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        running = false;
        cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        singeMarks = [];
        flames = [];
      }, 2500);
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
      // The hydrant put the fire out: every picture goes back to
      // unburned at once, and nothing can catch fire again until the
      // fire is turned back on.
      if (window.resetAllBurns) window.resetAllBurns();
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

  // 9. Burn effect — one shared engine, used by the portrait, the campaign
  //    thumbnails, campaign images, the passion-project book and the floating
  //    Mini Wheats. A canvas draws the image on top; hovering (or tapping)
  //    burns jagged ember holes in it, revealing whatever is underneath —
  //    the skeleton portrait, a scorched copy of the same image, or the
  //    book's pages. Fully burned, it rests, then the image comes back after
  //    about 2.7s (a third of the old 8s linger).
  //    Gated on the fire cursor: nothing catches fire while the cursor is
  //    not on fire, and turning the fire off with the hydrant resets every
  //    picture to unburned at once. A touch-only device has no cursor to be
  //    on fire, so taps can still burn there.
  // Last known pointer position on the page (client coords), updated on
  // every pointer move/down. See pointerOver() in attachBurnEffect.
  let lastPointer = null;
  let lastPointerMoveTime = null;

  // Every burn effect registers its reset here, so turning the fire off
  // (hydrant) can put every picture back to unburned at once.
  const burnResetFns = [];
  window.resetAllBurns = () => { burnResetFns.forEach(fn => fn()); };

  // A touch-only device has no cursor to be on fire, so taps can still
  // burn there; on a desktop the fire cursor must be on for anything
  // to catch fire.
  const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches;
  function burnAllowed() {
    return window.isFireCursorActive === true || isTouchOnly;
  }
  const trackPointer = (e) => {
    lastPointer = { x: e.clientX, y: e.clientY };
    lastPointerMoveTime = performance.now();
  };
  window.addEventListener('pointermove', trackPointer, { passive: true });
  window.addEventListener('pointerdown', trackPointer, { passive: true });
  window.addEventListener('mousemove', trackPointer, { passive: true });
  window.addEventListener('mousedown', trackPointer, { passive: true });

  function attachBurnEffect(opts) {
    const canvas = opts.canvas;
    const container = opts.container || canvas.parentElement;
    if (!canvas || !container) return null;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

    const ctx = canvas.getContext('2d');
    let animationId = null;
    let lastFrameTime = null;
    let isHovering = false;
    let burns = [];
    let fullBurnSince = null;
    let awaySince = null;
    let prevPointerX = null;
    let prevPointerY = null;
    let lastMouseX = null;
    let lastMouseY = null;
    let sourceImg = null;

    // Source: an <img> element, or a URL string (book cover).
    if (typeof opts.source === 'string') {
      sourceImg = new Image();
      sourceImg.src = opts.source;
    } else {
      sourceImg = opts.source;
    }
    if (!sourceImg) return null;

    function sourceReady() {
      return sourceImg.complete && sourceImg.naturalWidth > 0;
    }

    // Draw the source image, cover- (or contain-)fitting the canvas.
    function drawSourceCovered(comp) {
      ctx.globalCompositeOperation = comp;
      const cw = canvas.width, ch = canvas.height;
      const scale = opts.fit === 'contain'
        ? Math.min(cw / sourceImg.naturalWidth, ch / sourceImg.naturalHeight)
        : Math.max(cw / sourceImg.naturalWidth, ch / sourceImg.naturalHeight);
      const dw = sourceImg.naturalWidth * scale;
      const dh = sourceImg.naturalHeight * scale;
      ctx.drawImage(sourceImg, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    }

    function paintSource() {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!sourceReady()) return;
      const cw = canvas.width, ch = canvas.height;
      drawSourceCovered('source-over');
      if (opts.tint) {
        const g = ctx.createLinearGradient(0, 0, 0, ch);
        g.addColorStop(0, opts.tint[0]);
        g.addColorStop(1, opts.tint[1]);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
      }
    }

    function drawPristine() { paintSource(); }

    function buildJaggedPath(c, b, radiusOffset) {
      c.beginPath();
      const pts = [];
      for (let i = 0; i < 16; i++) {
        const angle = i * (Math.PI * 2) / 16;
        const r = (b.radius * b.speeds[i]) + radiusOffset;
        pts.push({ x: b.x + Math.cos(angle) * r, y: b.y + Math.sin(angle) * r });
      }
      c.moveTo((pts[0].x + pts[15].x) / 2, (pts[0].y + pts[15].y) / 2);
      for (let i = 0; i < 16; i++) {
        const nextI = (i + 1) % 16;
        c.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[nextI].x) / 2, (pts[i].y + pts[nextI].y) / 2);
      }
    }

    function drawBurn() {
      const maxRad = Math.hypot(canvas.width, canvas.height);
      const isFullyBurned = burns.length > 0 && burns.every(b => b.radius >= maxRad);

      paintSource();

      if (burns.length === 0) return;

      if (isFullyBurned) {
        ctx.globalCompositeOperation = 'destination-out';
        // Opaque fill: destination-out erases in proportion to the source
        // alpha, so a leftover gradient fillStyle (transparent at the
        // burn centre) would leave the wheat solid. Force it opaque.
        ctx.fillStyle = '#000';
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
      // Opaque fill, same reason as above: a leftover spark colour
      // (alpha 0.8) would only partly erase the hole.
      ctx.fillStyle = '#000';
      burns.forEach(b => {
        if (b.radius <= 0) return;
        buildJaggedPath(ctx, b, 0);
        ctx.fill();
      });

      // Wheat-only burn: keep the ember glow and the holes inside the
      // wheat itself, so the transparent corners never catch fire.
      if (opts.maskToSource && sourceReady()) {
        drawSourceCovered('destination-in');
      }
    }

    // When the picture first became fully burned, and when the mouse last
    // left it. A single timer armed at full-burn cannot be trusted here: a
    // floating wheat drifts in and out from under a still pointer, so
    // "hovering" flickers and a timer armed during one flicker fires during
    // another, cutting the reveal short. Instead, re-decide every frame
    // from these two timestamps.
    // Is the pointer over this picture RIGHT NOW? Uses the pointer's last
    // known position against the picture's CURRENT place (rotation-corrected),
    // not mouseenter/mouseleave — a drifting wheat moves in and out from
    // under a still pointer, so those events flicker and cannot be trusted
    // for the linger. Falls back to isHovering before any pointer is seen.
    function pointerOver() {
      if (!lastPointer) return isHovering;
      const p = pointFromClient(lastPointer.x, lastPointer.y);
      if (!p) return false;
      return p.x >= 0 && p.x <= canvas.width && p.y >= 0 && p.y <= canvas.height;
    }

    // Reset this picture to unburned, with no respawn: used when the
    // hydrant puts the fire out. A floater resumes drifting.
    function resetEffect() {
      burns = [];
      drawPristine();
      fullBurnSince = null;
      awaySince = null;
      lastFrameTime = null;
      container.style.animationPlayState = '';
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    }
    burnResetFns.push(resetEffect);

    function doReset() {
      resetEffect();
      // Only re-burn if the pointer is genuinely over the picture right
      // now (the browser's own :hover), not just because the tracked
      // pointer position is stale — otherwise a forced reset can
      // immediately respawn a small burn at the last mouse point that
      // never grows or clears, leaving a faint spot behind.
      if (container.matches(':hover') && lastMouseX !== null && lastMouseY !== null) {
        spawnBurn(lastMouseX, lastMouseY);
      }
    }

    function checkReset() {
      if (burns.length === 0) return;
      const maxRad = Math.hypot(canvas.width, canvas.height);
      // The whole picture has to burn through before it can come back.
      // A burn that is still growing never resets early, however long
      // the pointer has been away — it keeps burning at its usual pace
      // until the picture reads as fully burned. That happens once every
      // burn has grown past half the diagonal: from a typical hover the
      // holes and ember edge already cover the whole picture by then,
      // so waiting for the full diagonal would leave it sitting scorched
      // for seconds after it already looks done.
      if (burns.some(b => b.radius < maxRad * 0.5)) return;
      // Fully burned. While the pointer is still over it, hold the
      // reveal steady. The moment the pointer is away, snap straight
      // back to the clean picture — no linger, no delay.
      if (!pointerOver()) doReset();
    }

    // The floaters drift and rotate, so a bounding box is the WRONG size
    // for them: it is the rotated box (221x156), not the wheat (200x109).
    // Layout size (offsetWidth) is never affected by transforms, so use it.
    function layoutWidth() { return canvas.offsetWidth; }
    function layoutHeight() { return canvas.offsetHeight; }

    // Current rotation of the container (0 for everything except the
    // floating wheats), read from its computed transform matrix.
    function containerRotation() {
      const t = getComputedStyle(container).transform;
      if (!t || t === 'none') return 0;
      const m = t.match(/matrix\(([^)]+)\)/);
      if (!m) return 0;
      const parts = m[1].split(',').map(Number);
      if (parts.length < 2 || !isFinite(parts[0]) || !isFinite(parts[1])) return 0;
      return Math.atan2(parts[1], parts[0]);
    }

    function animate(now) {
      if (burns.length === 0) {
        animationId = null;
        lastFrameTime = null;
        return;
      }
      if (typeof now !== 'number') now = performance.now();

      // Frame delta, clamped so a backgrounded tab does not jump the
      // burn forward in one frame.
      const dt = lastFrameTime === null ? 0 : Math.min(50, Math.max(0, now - lastFrameTime));
      lastFrameTime = now;

      const maxRad = Math.hypot(canvas.width, canvas.height);
      // The burn takes the same time to cross any picture — about 18s
      // from first spark to fully burned through from a typical hover —
      // no matter how big or small the picture is. The growth rate
      // scales with the picture's own diagonal, so a small card and a
      // large portrait both burn across at the same pace, and the pace
      // never changes while the pointer is on the picture or after it
      // leaves. (45s to the full diagonal, because a picture reads as
      // covered once the burn reaches about half the diagonal from the
      // hover point.)
      const pixelsPerMs = maxRad / 45000;

      burns.forEach(b => {
        b.radius = Math.min(maxRad, b.radius + dt * pixelsPerMs);
      });

      drawBurn();
      checkReset();

      if (burns.length === 0) {
        animationId = null;
        lastFrameTime = null;
        return;
      }

      animationId = requestAnimationFrame(animate);
    }

    // For masked burns, the source image's alpha per canvas pixel, rebuilt
    // whenever the canvas is sized. Burns only start on an opaque pixel.
    let maskAlpha = null;
    function buildMask() {
      if (!opts.maskToSource || !sourceReady()) { maskAlpha = null; return; }
      const mc = document.createElement('canvas');
      mc.width = canvas.width;
      mc.height = canvas.height;
      const mctx = mc.getContext('2d');
      const scale = Math.max(canvas.width / sourceImg.naturalWidth, canvas.height / sourceImg.naturalHeight);
      const dw = sourceImg.naturalWidth * scale;
      const dh = sourceImg.naturalHeight * scale;
      mctx.drawImage(sourceImg, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
      maskAlpha = mctx.getImageData(0, 0, canvas.width, canvas.height).data;
    }

    function spawnBurn(mx, my) {
      // Nothing catches fire while the cursor is not on fire (the hydrant
      // put it out). Touch-only devices have no cursor, so taps burn there.
      if (!burnAllowed()) return;
      if (mx < 0 || my < 0 || mx > canvas.width || my > canvas.height) return;
      if (opts.maskToSource) {
        if (!maskAlpha) return;
        const ix = Math.floor(mx), iy = Math.floor(my);
        // Only burn where the fire actually is: if the pointer is on a
        // transparent part of the floater (not on the wheat itself), no
        // burn starts here. No falling back to the wheat's centre.
        if (maskAlpha[(iy * canvas.width + ix) * 4 + 3] < 40) return;
      }
      const speeds = Array.from({ length: 16 }, () => 0.7 + Math.random() * 0.6);
      burns.push({ x: mx, y: my, radius: 0, speeds });
      if (!animationId) animationId = requestAnimationFrame(animate);
    }

    function pointFromClient(clientX, clientY) {
      const lw = layoutWidth(), lh = layoutHeight();
      if (lw === 0 || lh === 0) return null;
      // The bounding box is the rotated box; its centre is the canvas
      // centre. Measure the pointer from that centre, rotate it back by
      // the container's angle, then scale into canvas pixels.
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      const dx = clientX - cx, dy = clientY - cy;
      const angle = containerRotation();
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const rx = dx * cos + dy * sin;
      const ry = -dx * sin + dy * cos;
      return {
        x: (rx / lw + 0.5) * canvas.width,
        y: (ry / lh + 0.5) * canvas.height
      };
    }

    function pointFromEvent(e) {
      return pointFromClient(e.clientX, e.clientY);
    }

    function resizeCanvas() {
      const lw = layoutWidth(), lh = layoutHeight();
      if (lw === 0 || lh === 0) return;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      const w = Math.max(1, Math.floor(lw * dpr));
      const h = Math.max(1, Math.floor(lh * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (burns.length === 0) drawPristine();
      else drawBurn();
      buildMask();
    }

    if (sourceReady()) resizeCanvas();
    else sourceImg.addEventListener('load', resizeCanvas);

    window.addEventListener('resize', resizeCanvas);

    container.addEventListener('mouseenter', (e) => {
      isHovering = true;
      // Hold the floater still while it burns: a drifting target makes the
      // hover unstable and the reveal hard to watch. It resumes on reset.
      // Only when a burn can actually start — with the fire off, the
      // wheat just keeps drifting.
      if (burnAllowed()) container.style.animationPlayState = 'paused';

      const p = pointFromEvent(e);
      if (!p) return;
      lastMouseX = p.x;
      lastMouseY = p.y;

      spawnBurn(lastMouseX, lastMouseY);

      // Keep the loop alive whenever there are burns to grow.
      if (burns.length > 0 && !animationId) animationId = requestAnimationFrame(animate);
    });

    container.addEventListener('mousemove', (e) => {
      if (!isHovering) return;

      const p = pointFromEvent(e);
      if (!p) return;
      lastMouseX = p.x;
      lastMouseY = p.y;

      if (Math.random() > 0.8) {
        spawnBurn(lastMouseX, lastMouseY);
      }
    });

    container.addEventListener('mouseleave', () => {
      // Do not reset here: a burn that has started keeps burning all the way
      // through on its own at its usual pace, and the picture only comes
      // back once it has fully burned through and the pointer is away
      // (checkReset handles that the moment the burn finishes).
      isHovering = false;
      lastMouseX = null;
      lastMouseY = null;
    });


    // Tap: touch users get a burn where they tap, instead of a hover.
    container.addEventListener('click', (e) => {
      const p = pointFromEvent(e);
      if (!p) return;
      lastMouseX = p.x;
      lastMouseY = p.y;
      spawnBurn(p.x, p.y);
    });

    return { canvas, resizeCanvas };
  }

  // 9a. Portrait (home page): burns away to reveal the skeleton underneath.
  (function initPortraitBurn() {
    const canvas = document.getElementById('burnCanvas');
    const container = document.getElementById('profilePicContainer');
    const img = document.getElementById('joseph-img');
    if (!canvas || !img || !container) return;
    attachBurnEffect({ canvas, source: img, container });
  })();

  // 9b. Any <img class="burnable">: burns away to reveal a scorched copy of
  //     itself underneath (the img gets the scorched filter; the canvas draws
  //     the normal image on top). Canvas is laid over the img's own box, so
  //     clicks still reach the link / image viewer underneath.
  (function initBurnableImages() {
    document.querySelectorAll('img.burnable').forEach(img => {
      if (img.dataset.burnInit) return;
      img.dataset.burnInit = '1';
      img.classList.add('burn-under-scorched');
      const parent = img.parentElement;
      if (!parent) return;
      if (getComputedStyle(parent).position === 'static') {
        parent.style.position = 'relative';
      }
      const canvas = document.createElement('canvas');
      canvas.className = 'burn-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      parent.appendChild(canvas);
      const layout = () => {
        canvas.style.left = img.offsetLeft + 'px';
        canvas.style.top = img.offsetTop + 'px';
        canvas.style.width = img.offsetWidth + 'px';
        canvas.style.height = img.offsetHeight + 'px';
      };
      layout();
      img.addEventListener('load', layout);
      window.addEventListener('resize', layout);
      attachBurnEffect({
        canvas,
        source: img,
        container: parent,
        fit: img.closest('.carousel-track') ? 'contain' : 'cover'
      });
    });
  })();


  // 9c. Passion-project book: burns the cover away to reveal the pages.
  (function initBookBurn() {
    const cover = document.querySelector('.book-cover');
    const book = document.querySelector('.book');
    if (!cover || !book) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'burn-canvas book-burn-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    cover.appendChild(canvas);
    attachBurnEffect({
      canvas,
      source: 'static/images/ForeignExchangeInHellCover.png',
      container: book,
      tint: ['rgba(143,106,58,0.25)', 'rgba(92,67,34,0.35)']
    });
  })();

  // 9d. Hero buttons ("See the Work" / "Contact Me"): burn like the images.
  //     A button is not an image, so render its look (background, inset
  //     border, text) onto an offscreen canvas and use that as the burn
  //     source. The button itself gets the scorched filter; the burn
  //     canvas is a sibling inside a positioned wrapper, so the filter
  //     never touches the canvas. Burns only start on an opaque pixel
  //     (maskToSource), so the ghost button's empty middle never catches
  //     fire — same rule as the floating wheats.
  (function initHeroButtonBurn() {
    const buttons = document.querySelectorAll('.resume-btn');
    if (!buttons.length) return;

    function roundedPath(c, x, y, w, h, r) {
      const rr = Math.max(0, Math.min(r, w / 2, h / 2));
      c.beginPath();
      c.moveTo(x + rr, y);
      c.lineTo(x + w - rr, y);
      c.arcTo(x + w, y, x + w, y + rr, rr);
      c.lineTo(x + w, y + h - rr);
      c.arcTo(x + w, y + h, x + w - rr, y + h, rr);
      c.lineTo(x + rr, y + h);
      c.arcTo(x, y + h, x, y + h - rr, rr);
      c.lineTo(x, y + rr);
      c.arcTo(x, y, x + rr, y, rr);
      c.closePath();
    }

    // The ghost button's "border" is an inset box-shadow, not a border.
    // Pull its spread and colour out of the computed box-shadow.
    function insetShadow(cs) {
      const bs = cs.boxShadow;
      if (!bs || bs === 'none' || bs.indexOf('inset') === -1) return null;
      const color = (bs.match(/rgba?\([^)]+\)/) || [])[0];
      const nums = bs.replace(/rgba?\([^)]+\)/g, '').replace(/inset/g, '').trim().split(/\s+/).map(Number);
      const spread = nums.length >= 4 ? nums[3] : 0;
      if (!color || !spread) return null;
      return { color, spread };
    }

    function drawButton(btn, off, textColor) {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      const w = Math.max(1, Math.floor(btn.offsetWidth * dpr));
      const h = Math.max(1, Math.floor(btn.offsetHeight * dpr));
      if (off.width !== w || off.height !== h) { off.width = w; off.height = h; }
      const c = off.getContext('2d');
      const cs = getComputedStyle(btn);
      c.clearRect(0, 0, w, h);
      const r = (parseFloat(cs.borderRadius) || 0) * dpr;
      const bg = cs.backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
        roundedPath(c, 0, 0, w, h, r);
        c.fillStyle = bg;
        c.fill();
      }
      const sh = insetShadow(cs);
      if (sh) {
        const s = sh.spread * dpr;
        roundedPath(c, s / 2, s / 2, w - s, h - s, Math.max(0, r - s / 2));
        c.strokeStyle = sh.color;
        c.lineWidth = s;
        c.stroke();
      }
      c.font = [cs.fontStyle, cs.fontVariant, cs.fontWeight, cs.fontSize, cs.fontFamily].join(' ');
      c.fillStyle = textColor;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(btn.textContent.trim(), w / 2, h / 2);
    }

    buttons.forEach(btn => {
      if (btn.dataset.burnInit) return;
      btn.dataset.burnInit = '1';

      // Wrapper carries the button's margins and the hover lift, so the
      // burn canvas (a sibling inside it) never drifts off the button.
      const wrap = document.createElement('span');
      wrap.className = 'burn-btn-wrap' + (btn.classList.contains('resume-btn-ghost') ? ' burn-btn-wrap-ghost' : '');
      btn.parentNode.insertBefore(wrap, btn);
      wrap.appendChild(btn);
      btn.style.margin = '0';
      btn.classList.add('burn-under-scorched');
      // The canvas draws the button's text; the button's own text is
      // hidden so the two never overlap into a blurry double layer.
      // Stored first, because the canvas needs the real colour.
      const textColor = getComputedStyle(btn).color;
      btn.style.color = 'transparent';

      const canvas = document.createElement('canvas');
      canvas.className = 'burn-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      wrap.appendChild(canvas);

      const off = document.createElement('canvas');
      const img = new Image();
      let effect = null;
      function render() {
        drawButton(btn, off, textColor);
        img.src = off.toDataURL();
      }
      img.addEventListener('load', () => { if (effect) effect.resizeCanvas(); });
      render();
      effect = attachBurnEffect({ canvas, source: img, container: wrap, maskToSource: true });

      // Re-render when the look can change: window size, or the hover
      // background (ember-dark / translucent gold on the ghost).
      let rt = null;
      window.addEventListener('resize', () => {
        clearTimeout(rt);
        rt = setTimeout(render, 150);
      });
      btn.addEventListener('mouseenter', render);
      btn.addEventListener('mouseleave', render);
    });
  })();
});
