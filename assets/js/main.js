/**
 * ZoneSynapse — Ideas • Code • Impact (V2 AI Masterpiece)
 * Interactive Neural Network, Multi-Agent Simulator, Live Terminal & SynapseBot
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. 7-Second Neural Welcome (2s) + Robot Builder & Verification (5s)
     -------------------------------------------------------------------------- */
  const buildIntro = document.getElementById('build-intro');
  const introWelcome = document.getElementById('intro-welcome');
  const introBuilderPhase = document.getElementById('intro-builder-phase');
  const skipBtn = document.getElementById('intro-skip-btn');
  const barFill = document.getElementById('intro-bar-fill');
  const pctEl = document.getElementById('intro-pct');
  const statusEl = document.getElementById('intro-status-text');
  const bpLaser = document.getElementById('bp-laser');
  const bpSpark = document.getElementById('bp-spark');
  const robotSvg = document.getElementById('intro-robot-svg');

  const bpBlocks = {
    nav: document.getElementById('bp-nav'),
    hero: document.getElementById('bp-hero'),
    core: document.getElementById('bp-core'),
    metrics: document.getElementById('bp-metrics')
  };

  const vhudVerify = document.getElementById('vhud-verify');
  const vhudTest = document.getElementById('vhud-test');
  const vhudGrant = document.getElementById('vhud-grant');
  const vhudLink1 = document.getElementById('vhud-link-1');
  const vhudLink2 = document.getElementById('vhud-link-2');

  function setVhudStep(el, state, iconClass, label) {
    if (!el) return;
    el.classList.remove('active', 'passed', 'granted');
    if (state) el.classList.add(state);
    const ic = el.querySelector('i');
    const sp = el.querySelector('span');
    if (ic && iconClass) ic.className = `bi ${iconClass}`;
    if (sp && label) sp.textContent = label;
  }

  let introFinished = false;
  let introRaf = 0;

  function finishIntro() {
    if (introFinished) return;
    introFinished = true;
    cancelAnimationFrame(introRaf);
    document.documentElement.classList.remove('intro-active');
    if (buildIntro) {
      buildIntro.classList.add('done');
      setTimeout(() => buildIntro.remove(), 750);
    }
  }

  if (prefersReducedMotion || !buildIntro) {
    finishIntro();
  } else {
    const WELCOME_MS = 1300;
    const BUILD_MS = 5000;
    const TOTAL_MS = WELCOME_MS + BUILD_MS; // 1.3s Welcome Agent + 5.0s Robot Build
    const startTime = performance.now();
    let lastStage = -1;
    let builderStarted = false;

    // Neural AI Cipher Decode on "Welcome to ZoneSynapse" during Act 1
    const wtPrefix = document.getElementById('wt-prefix');
    const wtBrand = document.getElementById('wt-brand');
    const glyphs = '01ΔΣλΩZ⚡';

    function runCipherDecode(el, finalStr, durationMs) {
      if (!el) return;
      const tStart = performance.now();
      function frame(now) {
        if (introFinished || builderStarted) return;
        const prog = Math.min(1, (now - tStart) / durationMs);
        const locked = Math.floor(prog * finalStr.length);
        let out = '';
        for (let i = 0; i < finalStr.length; i++) {
          if (finalStr[i] === ' ') out += ' ';
          else if (i < locked) out += finalStr[i];
          else out += glyphs[Math.floor(Math.random() * glyphs.length)];
        }
        el.textContent = out;
        if (prog < 1) requestAnimationFrame(frame);
        else el.textContent = finalStr;
      }
      requestAnimationFrame(frame);
    }

    runCipherDecode(wtPrefix, 'Welcome to', 520);
    runCipherDecode(wtBrand, 'ZoneSynapse', 780);

    const stages = [
      {
        at: 1300,
        block: 'nav',
        laserTop: '24%',
        laserRot: '12deg',
        sparkTop: '22%',
        sparkLeft: '46%',
        robotShift: 'translateY(-18px) rotate(-3deg)',
        text: '<i class="bi bi-shield-shaded me-2 text-info"></i>[01/04] Verifying session &amp; architecting layout…',
        onEnter: () => {
          setVhudStep(vhudVerify, 'active', 'bi-arrow-repeat', 'Verifying Visitor…');
        }
      },
      {
        at: 2450,
        block: 'hero',
        laserTop: '48%',
        laserRot: '3deg',
        sparkTop: '48%',
        sparkLeft: '36%',
        robotShift: 'translateY(-4px) rotate(-1deg)',
        text: '<i class="bi bi-magic me-2 text-info"></i>[02/04] Verified ✓ — Synthesizing UI &amp; typography…',
        onEnter: () => {
          setVhudStep(vhudVerify, 'passed', 'bi-check-circle-fill', 'Verified ✓');
          if (vhudLink1) vhudLink1.classList.add('lit');
          setVhudStep(vhudTest, 'active', 'bi-arrow-repeat', 'Testing System…');
        }
      },
      {
        at: 3600,
        block: 'core',
        laserTop: '54%',
        laserRot: '-4deg',
        sparkTop: '53%',
        sparkLeft: '76%',
        robotShift: 'translateY(4px) rotate(2deg)',
        text: '<i class="bi bi-cpu me-2 text-info"></i>[03/04] Running QA tests &amp; wiring AI sub-agents…',
        onEnter: () => {
          setVhudStep(vhudTest, 'active', 'bi-arrow-repeat', 'QA Testing…');
        }
      },
      {
        at: 4750,
        block: 'metrics',
        laserTop: '82%',
        laserRot: '-15deg',
        sparkTop: '84%',
        sparkLeft: '54%',
        robotShift: 'translateY(14px) rotate(-2deg)',
        text: '<i class="bi bi-shield-check me-2 text-success"></i>[04/04] All checks passed — Authorizing access…',
        onEnter: () => {
          setVhudStep(vhudTest, 'passed', 'bi-check-circle-fill', 'Tests Passed ✓');
          if (vhudLink2) vhudLink2.classList.add('lit');
          setVhudStep(vhudGrant, 'active', 'bi-arrow-repeat', 'Authorizing…');
        }
      },
      {
        at: 5550,
        block: null,
        laserTop: null,
        robotShift: 'translateY(-8px) scale(1.06)',
        text: '<i class="bi bi-unlock-fill me-2 text-success"></i><strong>ACCESS GRANTED ✓</strong> — Launching ZoneSynapse!',
        onEnter: () => {
          setVhudStep(vhudGrant, 'granted', 'bi-shield-fill-check', 'ACCESS GRANTED ✓');
        }
      }
    ];

    function runIntroFrame(now) {
      if (introFinished) return;
      const elapsed = now - startTime;

      // Act 1 -> Act 2 handoff at 1.3s
      if (elapsed >= WELCOME_MS && !builderStarted) {
        builderStarted = true;
        if (introWelcome) introWelcome.classList.add('hidden');
        if (introBuilderPhase) introBuilderPhase.classList.add('active');
      }

      if (elapsed >= WELCOME_MS) {
        const buildProgress = Math.min(1, (elapsed - WELCOME_MS) / BUILD_MS);
        const pct = Math.round(buildProgress * 100);
        if (barFill) barFill.style.width = `${pct}%`;
        if (pctEl) pctEl.textContent = `${pct}%`;
      }

      for (let i = stages.length - 1; i >= 0; i--) {
        if (elapsed >= stages[i].at) {
          if (lastStage !== i) {
            lastStage = i;
            const st = stages[i];
            if (statusEl) statusEl.innerHTML = st.text;
            if (st.block && bpBlocks[st.block]) {
              bpBlocks[st.block].classList.add('built');
            }
            if (st.onEnter) st.onEnter();
            if (robotSvg && st.robotShift) {
              robotSvg.style.transform = st.robotShift;
            }
            if (bpLaser && bpSpark) {
              if (st.laserTop) {
                bpLaser.style.opacity = '1';
                bpLaser.style.top = st.laserTop;
                bpLaser.style.transform = `rotate(${st.laserRot})`;
                bpSpark.style.opacity = '1';
                bpSpark.style.top = st.sparkTop;
                bpSpark.style.left = st.sparkLeft;
              } else {
                bpLaser.style.opacity = '0';
                bpSpark.style.opacity = '0';
              }
            }
          }
          break;
        }
      }

      if (elapsed >= TOTAL_MS) {
        finishIntro();
        return;
      }
      introRaf = requestAnimationFrame(runIntroFrame);
    }

    introRaf = requestAnimationFrame(runIntroFrame);
    if (skipBtn) skipBtn.addEventListener('click', finishIntro);
    // Hard safety fallback
    setTimeout(finishIntro, 7000);
  }

  /* --------------------------------------------------------------------------
     2. Footer Year
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --------------------------------------------------------------------------
     2b. Smart Theme Engine (Auto = Device Color Scheme + Local Time)
     -------------------------------------------------------------------------- */
  const themeBtn = document.getElementById('theme-switch');
  const themeBtnMobile = document.getElementById('theme-switch-mobile');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');
  const themeLabelMobile = document.getElementById('theme-label-mobile');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const colorQuery = window.matchMedia('(prefers-color-scheme: light)');

  function resolveTheme(mode) {
    if (mode === 'light' || mode === 'dark') return mode;
    const hr = new Date().getHours();
    const isDaytime = hr >= 6 && hr < 19;
    return colorQuery.matches || isDaytime ? 'light' : 'dark';
  }

  function applyTheme(mode) {
    const resolved = resolveTheme(mode);
    document.documentElement.setAttribute('data-theme', resolved);
    if (themeMeta) {
      themeMeta.setAttribute('content', resolved === 'light' ? '#f5f7fc' : '#02040a');
    }

    const labelMap = { auto: 'Auto', light: 'Light', dark: 'Dark' };
    const iconMap = {
      auto: 'bi bi-circle-half',
      light: 'bi bi-sun-fill',
      dark: 'bi bi-moon-stars-fill'
    };
    if (themeLabel) themeLabel.textContent = labelMap[mode] || 'Auto';
    if (themeLabelMobile) themeLabelMobile.textContent = labelMap[mode] || 'Auto';
    if (themeIcon) themeIcon.className = iconMap[mode] || iconMap.auto;
  }

  let themeMode = localStorage.getItem('zs-theme-mode') || 'auto';
  applyTheme(themeMode);

  function cycleTheme() {
    const order = ['auto', 'light', 'dark'];
    themeMode = order[(order.indexOf(themeMode) + 1) % order.length];
    localStorage.setItem('zs-theme-mode', themeMode);
    applyTheme(themeMode);
  }

  if (themeBtn) themeBtn.addEventListener('click', cycleTheme);
  if (themeBtnMobile) themeBtnMobile.addEventListener('click', cycleTheme);
  colorQuery.addEventListener('change', () => {
    if (themeMode === 'auto') applyTheme('auto');
  });
  setInterval(() => {
    if (themeMode === 'auto') applyTheme('auto');
  }, 60000);

  /* --------------------------------------------------------------------------
     2c. Neural Web-Audio Synthesizer (Safari-Safe Async Resume + Ambient Pad)
     -------------------------------------------------------------------------- */
  const soundBtn = document.getElementById('sound-switch');
  const soundIcon = document.getElementById('sound-icon');
  let soundOn = false;
  let audioCtx = null;
  let ambientGain = null;
  let ambientOscs = [];

  async function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }
    return audioCtx;
  }

  function startAmbientPad(ctx) {
    if (ambientOscs.length) return;
    try {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 320;

      ambientGain = ctx.createGain();
      ambientGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      ambientGain.gain.exponentialRampToValueAtTime(0.032, ctx.currentTime + 0.8);

      filter.connect(ambientGain);
      ambientGain.connect(ctx.destination);

      [110, 164.81, 220].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime(i === 0 ? -4 : i === 2 ? 4 : 0, ctx.currentTime);
        osc.connect(filter);
        osc.start();
        ambientOscs.push(osc);
      });
    } catch (_) {}
  }

  function stopAmbientPad() {
    if (!audioCtx || !ambientOscs.length) return;
    try {
      const now = audioCtx.currentTime;
      if (ambientGain) {
        ambientGain.gain.cancelScheduledValues(now);
        ambientGain.gain.setValueAtTime(Math.max(ambientGain.gain.value, 0.0001), now);
        ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      }
      const oldOscs = ambientOscs.slice();
      ambientOscs = [];
      setTimeout(() => {
        oldOscs.forEach(o => { try { o.stop(); o.disconnect(); } catch (_) {} });
      }, 280);
    } catch (_) {}
  }

  async function playNeuralTone(kind) {
    if (!soundOn) return;
    try {
      const ctx = await ensureAudio();
      if (!ctx) return;

      const now = ctx.currentTime;
      const freqs = kind === 'open'
        ? [523.25, 659.25, 783.99, 1046.5] // C5 major neural boot arpeggio
        : kind === 'hover'
          ? [880, 1046.5]
          : [640, 960];

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t0 = now + idx * (kind === 'open' ? 0.055 : 0.025);
        const dur = kind === 'open' ? 0.24 : 0.12;

        osc.type = kind === 'open' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, t0);

        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(kind === 'hover' ? 0.045 : 0.12, t0 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      });
    } catch (_) {}
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', async e => {
      e.stopPropagation();
      soundOn = !soundOn;
      soundBtn.classList.toggle('on', soundOn);
      if (soundIcon) {
        soundIcon.className = soundOn ? 'bi bi-volume-up-fill' : 'bi bi-volume-mute-fill';
      }
      if (soundOn) {
        const ctx = await ensureAudio();
        if (ctx) {
          await playNeuralTone('open');
          startAmbientPad(ctx);
        }
      } else {
        stopAmbientPad();
      }
    });
  }

  document.addEventListener('click', e => {
    if (!soundOn || e.target.closest('#sound-switch')) return;
    if (e.target.closest('button, a, .sim-tab, .faq-trigger')) {
      playNeuralTone('click');
    }
  });

  /* --------------------------------------------------------------------------
     3. Header Scroll State, Neon Progress Beam & Scroll-Top Button
     -------------------------------------------------------------------------- */
  const header = document.getElementById('header');
  const progressBar = document.getElementById('scroll-progress');
  const scrollTopBtn = document.getElementById('scroll-top');

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 28);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('show', y > 320);

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function toggleMobileMenu(forceState) {
    if (!mobileBtn || !mobileDrawer) return;
    const isOpen = typeof forceState === 'boolean'
      ? forceState
      : !mobileDrawer.classList.contains('open');
    mobileDrawer.classList.toggle('open', isOpen);
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
    const icon = mobileBtn.querySelector('i');
    if (icon) icon.className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => toggleMobileMenu());
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });
    document.addEventListener('click', e => {
      if (
        mobileDrawer.classList.contains('open') &&
        !mobileDrawer.contains(e.target) &&
        !mobileBtn.contains(e.target)
      ) {
        toggleMobileMenu(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Nav Scrollspy
     -------------------------------------------------------------------------- */
  const navLinks = document.querySelectorAll('.zs-nav a, .mobile-drawer a[href^="#"]');
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function updateScrollspy() {
    const scrollPos = window.scrollY + 180;
    let activeId = sections[0]?.id || '';
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) activeId = sec.id;
    }
    navLinks.forEach(link => {
      const target = link.getAttribute('href')?.replace('#', '');
      if (target && !link.classList.contains('btn-zs-primary')) {
        link.classList.toggle('active', target === activeId);
      }
    });
  }
  window.addEventListener('scroll', updateScrollspy, { passive: true });
  updateScrollspy();

  /* --------------------------------------------------------------------------
     6. Hero Cycling Headline (All-in-One Capabilities — No Client Spoilers)
     -------------------------------------------------------------------------- */
  const typedTarget = document.getElementById('typed-target');
  if (typedTarget && !prefersReducedMotion) {
    const phrases = [
      'Neural Automation',
      'AI Agents',
      'Custom ERPs',
      'Web Platforms',
      'Decision Systems',
      'Next-Gen Software'
    ];
    let pIndex = 0;
    let cIndex = phrases[0].length;
    let deleting = true;

    function tickType() {
      const word = phrases[pIndex];
      if (!deleting) {
        cIndex++;
        typedTarget.textContent = word.slice(0, cIndex);
        if (cIndex === word.length) {
          deleting = true;
          setTimeout(tickType, 1700);
          return;
        }
        setTimeout(tickType, 62);
      } else {
        cIndex--;
        typedTarget.textContent = word.slice(0, cIndex);
        if (cIndex === 0) {
          deleting = false;
          pIndex = (pIndex + 1) % phrases.length;
          setTimeout(tickType, 280);
          return;
        }
        setTimeout(tickType, 34);
      }
    }
    setTimeout(tickType, 1800);
  }

  /* --------------------------------------------------------------------------
     7. Hero Live Multi-Agent Terminal Ticker
     -------------------------------------------------------------------------- */
  const termLiveMsg = document.getElementById('term-live-msg');
  if (termLiveMsg && !prefersReducedMotion) {
    const events = [
      'AI Orchestrator delegating multi-step workflow (14ms)',
      'Web & SEO Agent auditing Core Web Vitals (98/100)',
      'Institutional ERP syncing automated attainment reports ✓',
      'Retail Operations Engine reconciling GST & live inventory ✓',
      'Intelligence Layer publishing executive KPI summary ✓',
      'Security Agent verifying encrypted data pipeline ✓'
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % events.length;
      termLiveMsg.style.opacity = '0';
      setTimeout(() => {
        termLiveMsg.textContent = events[idx];
        termLiveMsg.style.opacity = '1';
      }, 220);
    }, 2900);
  }

  /* --------------------------------------------------------------------------
     8. Interactive Multi-Agent Workflow Simulator (#agents)
     -------------------------------------------------------------------------- */
  const simData = {
    automation: {
      nodes: [
        ['Client Workflow', 'Inquiries, messages, forms & repetitive tasks captured automatically.'],
        ['AI Orchestrator', 'Classifies intent, applies business rules & delegates to sub-agents.'],
        ['Bot + Sheet Sync', 'Sends instant AI replies, logs rows, triggers alerts & updates CRM.'],
        ['24/7 Live System', 'Zero manual follow-ups with accurate analytics & instant reporting.']
      ],
      log: 'Active Pipeline: <strong>AI Bot + Workflow Automation</strong> → Latency &lt; 25ms',
      m1: '99.9% Automated',
      m2: 'Zero Manual Lag'
    },
    web: {
      nodes: [
        ['Brand & Goals', 'Maps audience, services, keywords & high-converting page flow.'],
        ['UI/UX + SEO Agent', 'Builds mobile-first responsive layouts with semantic JSON-LD schema.'],
        ['Full-Stack Engine', 'Deploys ultra-fast pages, lead automation & e-commerce checkout.'],
        ['Search & Growth', 'Google-indexed storefront engineered for speed, trust & conversions.']
      ],
      log: 'Active Pipeline: <strong>Web + E-Commerce + SEO Agent</strong> → Lighthouse Target 95+',
      m1: 'SEO Schema Ready',
      m2: 'Mobile-First Speed'
    },
    erp: {
      nodes: [
        ['Institution Data', 'Students, staff, inventory, billing & academic rules centralized.'],
        ['Rule & Auth Core', 'Role-based access, validation checks & automated workflow engine.'],
        ['Compute Sub-Agent', 'Calculates attainment, attendance, ledgers & instant reports.'],
        ['Live Cloud ERP', 'Multi-user dashboards delivering total accuracy with one-click export.']
      ],
      log: 'Active Pipeline: <strong>Custom ERP + Analytics Agent</strong> → Real-Time Sync Active',
      m1: 'Multi-Role Security',
      m2: 'Instant Auto Reports'
    },
    desktop: {
      nodes: [
        ['Field & Retail Counter', 'Item quantities, unit conversions & customer records captured rapidly.'],
        ['Deterministic Engine', 'Computes taxes, discounts, margins & stock deductions instantaneously.'],
        ['Ledger & Print Agent', 'Produces audit-ready invoices & updates local ledgers automatically.'],
        ['Zero-Downtime Ops', 'Fast, offline-resilient business software built for uninterrupted days.']
      ],
      log: 'Active Pipeline: <strong>Offline-First Operations Suite</strong> → Zero-Latency Local Core',
      m1: 'No Internet Required',
      m2: 'Instant Reconciliation'
    }
  };

  const simTabs = document.querySelectorAll('.sim-tab');
  const simNodes = document.querySelectorAll('#sim-pipeline .sim-node');

  simTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.mode;
      const cfg = simData[mode];
      if (!cfg) return;

      simTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      cfg.nodes.forEach(([title, desc], i) => {
        const tEl = document.getElementById(`sim-n${i + 1}-title`);
        const dEl = document.getElementById(`sim-n${i + 1}-desc`);
        if (tEl) tEl.textContent = title;
        if (dEl) dEl.textContent = desc;
      });

      const logEl = document.getElementById('sim-log-text');
      const m1El = document.getElementById('sim-metric-1');
      const m2El = document.getElementById('sim-metric-2');
      if (logEl) logEl.innerHTML = `<span class="term-prompt">›</span> ${cfg.log}`;
      if (m1El) m1El.innerHTML = `<i class="bi bi-check-circle me-1"></i>${cfg.m1}`;
      if (m2El) m2El.innerHTML = `<i class="bi bi-lightning-charge me-1"></i>${cfg.m2}`;
    });
  });

  if (simNodes.length && !prefersReducedMotion) {
    let activeStep = 0;
    setInterval(() => {
      simNodes.forEach((n, idx) => n.classList.toggle('firing', idx === activeStep));
      activeStep = (activeStep + 1) % simNodes.length;
    }, 1350);
  }

  /* --------------------------------------------------------------------------
     9. Mouse-Tracking Spotlight Glow on Cards
     -------------------------------------------------------------------------- */
  if (!prefersReducedMotion) {
    document.querySelectorAll('.spotlight-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x}%`);
        card.style.setProperty('--my', `${y}%`);
      });
    });
  }

  /* --------------------------------------------------------------------------
     10. Scroll Reveal Observer & Animated Counters
     -------------------------------------------------------------------------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target || '0', 10);
    if (!target || el.dataset.animated) return;
    el.dataset.animated = '1';

    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }

    const duration = 1150;
    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.querySelectorAll('.counter').forEach(animateCounter);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => {
    if (el.classList.contains('visible')) {
      el.querySelectorAll('.counter').forEach(animateCounter);
    } else {
      revealObserver.observe(el);
    }
  });

  /* --------------------------------------------------------------------------
     11. Smooth FAQ Accordion
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --------------------------------------------------------------------------
     12. Calm Neuromorphic Synaptic Wave Canvas (Minimal, Luxury, Zero Clutter)
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('neural-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    const palette = [
      { rgb: '34, 230, 255', hex: '#22e6ff' },
      { rgb: '168, 85, 247', hex: '#a855f7' },
      { rgb: '244, 114, 182', hex: '#f472b6' }
    ];

    // Only 2 serene, graceful parallel neuromorphic waves sweeping the lower canvas
    const waveDefs = [
      { baseY: 0.72, amp: 24, freq: 0.0026, speed: 0.0085, phase: 0.0, alpha: 0.16, width: 1.35, c1: '34, 230, 255', c2: '168, 85, 247' },
      { baseY: 0.78, amp: 30, freq: 0.0021, speed: 0.0065, phase: 2.1, alpha: 0.12, width: 1.15, c1: '168, 85, 247', c2: '244, 114, 182' }
    ];

    let width = 0;
    let height = 0;
    let t = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let stars = [];
    let wavePulses = [];
    let ripples = [];
    let trail = [];
    const mouse = { x: -9999, y: -9999, active: false, smoothY: 0.5 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Minimal soft ambient synaptic specks (no tangled web clutter!)
      const count = width < 768 ? 14 : 26;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: Math.random() * 1.4 + 0.8,
        twinkle: Math.random() * Math.PI * 2,
        c: palette[Math.floor(Math.random() * palette.length)]
      }));

      // Just 2 silky smooth continuous light pulses gliding across the waves
      wavePulses = [
        { waveIndex: 0, u: 0.15, speed: 0.0014, rgb: '34, 230, 255' },
        { waveIndex: 1, u: 0.72, speed: -0.0011, rgb: '244, 114, 182' }
      ];
    }

    function waveY(def, x, time) {
      const tilt = (mouse.smoothY - 0.5) * 14;
      const amp = def.amp + scrollBoost * 10;
      return (
        height * def.baseY +
        Math.sin(x * def.freq + time * def.speed * 60 + def.phase) * amp +
        tilt * Math.sin((x / Math.max(width, 1)) * Math.PI)
      );
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      trail.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (trail.length > 20) trail.shift();
    }, { passive: true });
    window.addEventListener('mouseleave', () => { mouse.active = false; });
    window.addEventListener('scroll', () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(0.8, scrollBoost + dy * 0.004);
    }, { passive: true });

    // Subtle click ripple on empty background
    window.addEventListener('click', e => {
      if (e.target.closest('button, a, input, select, textarea, .bot-panel')) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        r: 10,
        maxR: Math.min(width, 280),
        alpha: 0.28,
        rgb: palette[Math.floor(Math.random() * palette.length)].rgb
      });
    });

    resize();

    function render() {
      if (document.hidden) {
        requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      t += 0.016;
      scrollBoost *= 0.94;
      const targetMy = mouse.active ? mouse.y / Math.max(height, 1) : 0.5;
      mouse.smoothY += (targetMy - mouse.smoothY) * 0.03;

      // 1. Two serene, whisper-soft neuromorphic waves (adapts cleanly to Light & Dark mode)
      const isLightTheme = document.documentElement.getAttribute('data-theme') === 'light';
      const activeWaveDefs = isLightTheme
        ? [
            { ...waveDefs[0], alpha: 0.22, c1: '2, 132, 199', c2: '79, 70, 229' },
            { ...waveDefs[1], alpha: 0.16, c1: '124, 58, 237', c2: '192, 38, 211' }
          ]
        : waveDefs;

      const step = width < 768 ? 16 : 10;
      ctx.save();
      ctx.globalCompositeOperation = isLightTheme ? 'source-over' : 'lighter';

      for (const def of activeWaveDefs) {
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, `rgba(${def.c1}, 0)`);
        grad.addColorStop(0.25, `rgba(${def.c1}, ${def.alpha})`);
        grad.addColorStop(0.55, `rgba(${def.c2}, ${def.alpha * 1.15})`);
        grad.addColorStop(0.82, `rgba(${def.c1}, ${def.alpha * 0.85})`);
        grad.addColorStop(1, `rgba(${def.c2}, 0)`);

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const y = waveY(def, x, t);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = def.width;
        ctx.stroke();
      }

      // 2. Smooth continuous light glides along each wave (zero dotted artifacts)
      for (const p of wavePulses) {
        p.u += p.speed;
        if (p.u > 1.14) p.u = -0.14;
        if (p.u < -0.14) p.u = 1.14;

        const def = waveDefs[p.waveIndex];
        const headX = p.u * width;
        const dir = p.speed >= 0 ? -1 : 1;
        const tailLen = 190;

        ctx.beginPath();
        for (let k = 0; k <= 24; k++) {
          const tx = headX + (dir * tailLen * k) / 24;
          const ty = waveY(def, tx, t);
          if (k === 0) ctx.moveTo(tx, ty);
          else ctx.lineTo(tx, ty);
        }
        const tailGrad = ctx.createLinearGradient(headX, 0, headX + dir * tailLen, 0);
        tailGrad.addColorStop(0, `rgba(${p.rgb}, 0.55)`);
        tailGrad.addColorStop(1, `rgba(${p.rgb}, 0)`);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // 3. Soft click-triggered ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rp = ripples[r];
        rp.r += 4;
        rp.alpha *= 0.945;
        if (rp.r >= rp.maxR || rp.alpha < 0.01) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rp.rgb}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.restore();

      // 3b. Silky fleeting mouse-follow synaptic ribbon (fades cleanly when stopped)
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.045;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }
      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const ratio = i / trail.length;
          const alpha = curr.life * ratio * 0.48;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = i % 2 === 0
            ? `rgba(34, 230, 255, ${alpha.toFixed(3)})`
            : `rgba(244, 114, 182, ${alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, ratio * 2.8);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      // 4. Ultra-minimal drifting ambient specks (calm velvet depth)
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        s.twinkle += 0.018;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        const alpha = 0.16 + Math.sin(s.twinkle) * 0.12;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.c.rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  /* --------------------------------------------------------------------------
     13. Silky Magnetic Cursor Follower (Aura + Ring + Dot — Desktop Only)
     -------------------------------------------------------------------------- */
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isFinePointer && !prefersReducedMotion) {
    const aura = document.createElement('div');
    const ring = document.createElement('div');
    const dot = document.createElement('div');
    aura.className = 'cursor-aura';
    ring.className = 'cursor-ring';
    dot.className = 'cursor-dot';
    document.body.append(aura, ring, dot);

    let mx = -999;
    let my = -999;
    let ax = -999;
    let ay = -999;
    let rx = -999;
    let ry = -999;
    let visible = false;

    window.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        ax = rx = mx;
        ay = ry = my;
        visible = true;
        aura.style.opacity = '1';
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      visible = false;
      aura.style.opacity = '0';
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    });

    window.addEventListener('mousedown', () => ring.classList.add('clicking'));
    window.addEventListener('mouseup', () => ring.classList.remove('clicking'));

    const interactiveSelector = 'a, button, .spotlight-card, .sim-tab, .faq-trigger, input, select, textarea, .sub-agent-node';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(interactiveSelector)) ring.classList.add('hovering');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(interactiveSelector)) ring.classList.remove('hovering');
    });

    function animateCursor() {
      ax += (mx - ax) * 0.09;
      ay += (my - ay) * 0.09;
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      aura.style.transform = `translate(${ax}px, ${ay}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  /* --------------------------------------------------------------------------
     14. 3D Parallax on Hero Core + Magnetic Buttons + Cmd+K Command Palette
     -------------------------------------------------------------------------- */
  if (isFinePointer && !prefersReducedMotion) {
    const constellation = document.querySelector('.agent-constellation');
    const heroSec = document.getElementById('hero');
    if (constellation && heroSec) {
      heroSec.addEventListener('mousemove', e => {
        const rect = constellation.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const rx = Math.max(-7, Math.min(7, ((e.clientY - cy) / 360) * -6));
        const ry = Math.max(-7, Math.min(7, ((e.clientX - cx) / 360) * 6));
        constellation.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }, { passive: true });
      heroSec.addEventListener('mouseleave', () => {
        constellation.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      });
    }

    document.querySelectorAll('.btn-zs-primary, .btn-zs-ghost').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Command Palette (Cmd+K / Ctrl+K)
  const cmdkBackdrop = document.getElementById('cmdk-backdrop');
  const cmdkTrigger = document.getElementById('cmdk-trigger');
  const cmdkInput = document.getElementById('cmdk-input');
  const cmdkList = document.getElementById('cmdk-list');

  if (cmdkBackdrop && cmdkInput && cmdkList) {
    const commands = [
      { label: 'Explore AI Agents & Simulator', icon: 'bi-cpu', tag: 'Section', run: () => location.assign('#agents') },
      { label: 'Capabilities & Services', icon: 'bi-grid', tag: 'Section', run: () => location.assign('#services') },
      { label: 'Selected Work & Platforms', icon: 'bi-layers', tag: 'Section', run: () => location.assign('#products') },
      { label: 'Visit Refurb360 (refurb360.in)', icon: 'bi-box-arrow-up-right', tag: 'Live', run: () => window.open('https://refurb360.in', '_blank', 'noopener') },
      { label: 'Preview OutcomeX — OBE ERP', icon: 'bi-box-arrow-up-right', tag: 'Live', run: () => window.open('https://zonesynapse-ckcet-obe.pages.dev', '_blank', 'noopener') },
      { label: 'Transparent Pricing Plans', icon: 'bi-tag', tag: 'Section', run: () => location.assign('#pricing') },
      { label: 'Ask Zyn AI Companion', icon: 'bi-stars', tag: 'AI', run: () => document.getElementById('bot-launcher')?.click() },
      { label: 'Switch Theme (Auto / Light / Dark)', icon: 'bi-circle-half', tag: 'Theme', run: cycleTheme },
      { label: 'Start a Project / Contact Form', icon: 'bi-send', tag: 'Section', run: () => location.assign('#contact') },
      { label: 'Chat on WhatsApp (+91 86808 20922)', icon: 'bi-whatsapp', tag: 'Direct', run: () => window.open('https://wa.me/918680820922', '_blank', 'noopener') }
    ];

    let filtered = commands.slice();
    let selIndex = 0;

    function renderCmdk() {
      cmdkList.innerHTML = '';
      if (!filtered.length) {
        cmdkList.innerHTML = '<div class="cmdk-item"><span class="cmdk-item-left"><i class="bi bi-search"></i>No matching commands</span></div>';
        return;
      }
      filtered.forEach((cmd, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cmdk-item${idx === selIndex ? ' selected' : ''}`;
        btn.innerHTML = `<span class="cmdk-item-left"><i class="bi ${cmd.icon}"></i><span>${cmd.label}</span></span><span class="cmdk-item-tag">${cmd.tag}</span>`;
        btn.addEventListener('click', () => {
          closeCmdk();
          cmd.run();
        });
        cmdkList.appendChild(btn);
      });
    }

    function openCmdk() {
      filtered = commands.slice();
      selIndex = 0;
      cmdkInput.value = '';
      renderCmdk();
      cmdkBackdrop.classList.add('open');
      cmdkBackdrop.setAttribute('aria-hidden', 'false');
      setTimeout(() => cmdkInput.focus(), 60);
    }

    function closeCmdk() {
      cmdkBackdrop.classList.remove('open');
      cmdkBackdrop.setAttribute('aria-hidden', 'true');
    }

    if (cmdkTrigger) cmdkTrigger.addEventListener('click', openCmdk);
    cmdkBackdrop.addEventListener('click', e => {
      if (e.target === cmdkBackdrop) closeCmdk();
    });

    cmdkInput.addEventListener('input', () => {
      const q = cmdkInput.value.trim().toLowerCase();
      filtered = commands.filter(c => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
      selIndex = 0;
      renderCmdk();
    });

    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        cmdkBackdrop.classList.contains('open') ? closeCmdk() : openCmdk();
        return;
      }
      if (!cmdkBackdrop.classList.contains('open')) return;
      if (e.key === 'Escape') {
        closeCmdk();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length) {
          selIndex = (selIndex + 1) % filtered.length;
          renderCmdk();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length) {
          selIndex = (selIndex - 1 + filtered.length) % filtered.length;
          renderCmdk();
        }
      } else if (e.key === 'Enter' && filtered[selIndex]) {
        e.preventDefault();
        const chosen = filtered[selIndex];
        closeCmdk();
        chosen.run();
      }
    });
  }

  /* --------------------------------------------------------------------------
     15. Animated Cartoon AI Companion — "Zyn"
     -------------------------------------------------------------------------- */
  const botLauncher = document.getElementById('bot-launcher');
  const mascotSpeech = document.getElementById('mascot-speech');
  const botPanel = document.getElementById('bot-panel');
  const botClose = document.getElementById('bot-close');
  const botForm = document.getElementById('bot-form');
  const botInput = document.getElementById('bot-input');
  const botMessages = document.getElementById('bot-messages');

  function toggleBot(force) {
    if (!botLauncher || !botPanel) return;
    const open = typeof force === 'boolean' ? force : !botPanel.classList.contains('open');
    botPanel.classList.toggle('open', open);
    botLauncher.setAttribute('aria-expanded', String(open));
    botPanel.setAttribute('aria-hidden', String(!open));
    if (mascotSpeech) mascotSpeech.classList.toggle('hide', open);
    if (open && botInput) setTimeout(() => botInput.focus(), 220);
  }

  function addBotMsg(text, who) {
    if (!botMessages) return;
    const div = document.createElement('div');
    div.className = `bot-msg ${who}`;
    div.innerHTML = text;
    botMessages.appendChild(div);
    botMessages.scrollTop = botMessages.scrollHeight;
  }

  function replyToUser(q) {
    const lower = q.toLowerCase();
    let ans = 'I’m happy to walk you through our <strong>applied AI workflows, web platforms, institutional ERPs, offline-first business suites, pricing, or contact options</strong>. You can also connect straight on <a href="https://wa.me/918680820922" target="_blank" rel="noopener">WhatsApp</a>.';

    if (/(price|pricing|cost|plan|fee|rate|budget)/.test(lower)) {
      ans = 'Our transparent engagement tiers:<br>• <strong>Starter:</strong> ₹5,999 — 5-page SEO platform + automated lead sync<br>• <strong>Business:</strong> ₹19,999 — Commerce + AI assistant + advanced SEO<br>• <strong>Enterprise:</strong> ₹39,999 — Custom ERP, analytics &amp; automation<br><a href="#pricing">View Pricing →</a>';
    } else if (/(erp|exe|billing|desktop|offline|college|obe|tile|shop|enterprise)/.test(lower)) {
      ans = 'We engineer both <strong>cloud-native institutional ERPs</strong> (including automated OBE attainment) and <strong>resilient offline-first retail &amp; billing suites</strong> designed for uninterrupted daily operations. <a href="#products">See Selected Work →</a>';
    } else if (/(service|solution|capabilit|what do you|provide|build|bot|ai|agent|auto)/.test(lower)) {
      ans = 'ZoneSynapse builds complete software ecosystems: <strong>Applied AI Agents &amp; Automation, Web &amp; Commerce Platforms, Custom ERPs, Offline-First Business Software, Decision Intelligence, Product Design, and Research Prototyping.</strong> <a href="#services">Explore Capabilities →</a>';
    } else if (/(contact|phone|call|whatsapp|location|address|email|reach)/.test(lower)) {
      ans = 'Reach our engineering team:<br>📞 <a href="tel:+918680820922">+91 86808 20922</a><br>💬 <a href="https://wa.me/918680820922" target="_blank" rel="noopener">Start a WhatsApp Chat</a><br>📍 Kurinjipadi, Cuddalore, Tamil Nadu – 607302<br><a href="#contact">Open Inquiry Form →</a>';
    } else if (/(hi|hello|hey|vanakkam)/.test(lower)) {
      ans = 'Hello! Welcome to <strong>ZoneSynapse</strong> — Ideas • Code • Impact. What system or workflow would you like to simplify with intelligent engineering?';
    }

    setTimeout(() => addBotMsg(ans, 'ai'), 320);
  }

  if (botLauncher) botLauncher.addEventListener('click', () => toggleBot());
  if (mascotSpeech) mascotSpeech.addEventListener('click', () => toggleBot(true));
  if (botClose) botClose.addEventListener('click', () => toggleBot(false));

  document.querySelectorAll('.bot-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.q || chip.textContent;
      addBotMsg(q, 'user');
      replyToUser(q);
    });
  });

  if (botForm && botInput) {
    botForm.addEventListener('submit', e => {
      e.preventDefault();
      const q = botInput.value.trim();
      if (!q) return;
      addBotMsg(q.replace(/</g, '&lt;').replace(/>/g, '&gt;'), 'user');
      botInput.value = '';
      replyToUser(q);
    });
  }

  /* --------------------------------------------------------------------------
     14. Contact Form -> Google Sheets (Apps Script Web App)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    // Deployed Google Apps Script Web App URL (Connected to ZoneSynapse Inquiries Sheet)
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwp0roXxELZHtqP594amTUJr2z_3MC-17WfrolKlU_lWcqmQegGkXj9-nnGFfKxrWHMzA/exec';

    const loadingEl = document.getElementById('form-loading');
    const errorEl = document.getElementById('form-error');
    const errorTextEl = document.getElementById('form-error-text');
    const successEl = document.getElementById('form-success');
    const submitBtn = document.getElementById('form-submit-btn');

    function setFormState(state, message) {
      if (loadingEl) loadingEl.classList.toggle('show', state === 'loading');
      if (errorEl) errorEl.classList.toggle('show', state === 'error');
      if (successEl) successEl.classList.toggle('show', state === 'success');
      if (state === 'error' && errorTextEl && message) errorTextEl.textContent = message;
    }

    contactForm.addEventListener('submit', async e => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      if (GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
        setFormState(
          'error',
          'Google Sheets endpoint is ready to connect! Add your deployed Apps Script Web App URL in assets/js/main.js.'
        );
        return;
      }

      setFormState('loading');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          body: formData
        });

        if (!response.ok) throw new Error('Network error');

        const data = await response.json();
        if (data.result === 'success') {
          setFormState('success');
          contactForm.reset();
        } else {
          throw new Error(data.error || 'Submission failed');
        }
      } catch (err) {
        setFormState('error', 'Could not send your message right now. Please try WhatsApp or call +91 86808 20922.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
})();
