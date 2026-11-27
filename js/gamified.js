(() => {
  'use strict';

  /* ---------- DATA ---------- */
  const QUEST_DATA = {
    prevdengue: {
      badge: '001 // CODING PROJECT · LIVE',
      title: 'PrevDengue',
      subtitle: 'AI Dengue Prediction & Prevention Platform',
      summary: 'AI early-warning platform scoring dengue risk (Low to Critical) across all 64 districts of Bangladesh and forecasting outbreaks 2–4 weeks ahead using an XGBoost + LightGBM ensemble with SHAP explainability.',
      architecture: [
        '4 independently deployable layers: React/TypeScript frontend, FastAPI backend, ML prediction microservice, and PostgreSQL/PostGIS database.',
        'Deployed publicly on Vercel and Supabase.',
        'Citizen, volunteer, and admin portals with OTP + JWT authentication, subscriptions, volunteer job dispatch, SOS workflows, and DGHS-compatible CSV export.',
        'Bilingual (BN/EN) interactive risk map and symptom checker.'
      ],
      stack: ['FastAPI', 'React / TS', 'XGBoost', 'LightGBM', 'SHAP', 'PostgreSQL / PostGIS', 'Vercel', 'Supabase'],
      primaryUrl: 'https://prevdengue.vercel.app/',
      primaryLabel: 'OPEN LIVE APP ↗'
    },
    arooohi: {
      badge: '002 // CODING PROJECT · TEAM',
      title: 'Arooohi',
      subtitle: 'Student Ride-Sharing Platform',
      summary: 'Co-developed campus ride-sharing platform with a FastAPI backend and React frontend covering rider, driver, and admin roles across 20 features.',
      architecture: [
        'BRACU email & OTP verification, ride matching, and live GPS tracking over WebSockets.',
        'Fare splitting by booked seats, surge multiplier based on time of day and active ride load, late-cancellation fees (20% of fare, min Tk 20, max Tk 150), and automatic rider-to-driver transfer when a ride ends.',
        'Simulated bKash top-up wallet confirming payments server-side before crediting to keep balance consistent with the transaction list.',
        'Co-authored Software Requirements Specification (SRS), UML class design, 5-sprint Agile plan, testable acceptance criteria, and auto-generated Swagger UI.'
      ],
      stack: ['FastAPI', 'React', 'WebSockets', 'Swagger / OpenAPI', 'SRS & UML', 'Agile'],
      primaryUrl: 'https://github.com/dimetsukokonoi/Ar000hi',
      primaryLabel: 'VIEW GITHUB ↗'
    },
    csehelper: {
      badge: '003 // 6,312 USERS · LIVE',
      title: 'CSE Helper',
      subtitle: 'Interactive CSE Learning Platform',
      summary: 'Simulation platform visually demonstrating foundational CS concepts for undergraduate coursework, turning abstract algorithms into step-by-step interactive explanations.',
      architecture: [
        'Built interactive algorithm and data structure simulations.',
        'Deployed publicly and recorded 6,312 users through Supabase analytics.'
      ],
      stack: ['JavaScript', 'Interactive Web', 'Supabase'],
      primaryUrl: 'https://csehelper.vercel.app/',
      primaryLabel: 'OPEN LIVE APP ↗'
    },
    stocksync: {
      badge: '004 // CODING PROJECT · GITHUB',
      title: 'StockSync',
      subtitle: 'Cloud Inventory Platform',
      summary: 'Cloud-synchronized inventory tracking platform streamlining real-time stock management.',
      architecture: [
        'Integrated responsive UI components with backend synchronization to minimize data latency.',
        'Structured around a cloud-synced data flow.'
      ],
      stack: ['JavaScript', 'HTML5', 'Cloud Infrastructure'],
      primaryUrl: 'https://github.com/dimetsukokonoi/StockSync',
      primaryLabel: 'VIEW GITHUB ↗'
    },
    timewizard: {
      badge: '005 // CHROME EXTENSION · TOOLS',
      title: 'TimeWizard',
      subtitle: 'Focus & Task Timer Extension',
      summary: 'Focus-oriented Chrome browser extension helping users monitor task durations and manage daily workflows.',
      architecture: [
        'Built with Chrome Extension APIs with interactive UI elements and zero background lag.'
      ],
      stack: ['JavaScript', 'Chrome Extension API', 'HTML / CSS'],
      primaryUrl: 'https://github.com/dimetsukokonoi/TimeWizard',
      primaryLabel: 'VIEW GITHUB ↗'
    },
    takabachai: {
      badge: '006 // LAYERED DESKTOP · JAVA',
      title: 'Taka Bachai',
      subtitle: 'Personal Finance Desktop App',
      summary: 'Database-driven personal finance desktop application focused on transaction tracking and categorization.',
      architecture: [
        'Automated spending-pattern analysis and financial summaries.',
        'Strict separation between relational database storage, business logic, and interface layers.'
      ],
      stack: ['Java', 'Relational DB / SQL', 'Layered OOP'],
      primaryUrl: 'https://github.com/dimetsukokonoi/Taka_Bachai',
      primaryLabel: 'VIEW GITHUB ↗'
    }
  };

  const SKILL_BRANCHES = {
    backend: [
      { name: 'FastAPI (Python)', proof: 'PrevDengue & Arooohi backends' },
      { name: 'RESTful APIs', proof: 'OTP + JWT auth & multi-role portals' },
      { name: 'WebSockets', proof: 'Real-time ride matching & GPS tracking' },
      { name: 'PostgreSQL / PostGIS', proof: '64-district geospatial dengue data' },
      { name: 'Swagger / OpenAPI', proof: 'Auto-generated API documentation' },
      { name: 'Business Logic', proof: 'Surge pricing, fare splitting & wallet ledger' }
    ],
    languages: [
      { name: 'Python', proof: 'FastAPI & ML microservice integration' },
      { name: 'Java', proof: 'OOP & Taka Bachai desktop app' },
      { name: 'C++', proof: '250+ problems on Codeforces' },
      { name: 'JavaScript', proof: 'CSE Helper, StockSync & TimeWizard' },
      { name: 'SQL', proof: 'Relational database schema & queries' },
      { name: 'HTML5 / CSS3', proof: 'Responsive UI engineering' }
    ],
    frontend: [
      { name: 'React.js / TypeScript', proof: 'PrevDengue & Arooohi web apps' },
      { name: 'Interactive Web UI', proof: 'CSE Helper (6,312 users)' },
      { name: 'Chrome Extension API', proof: 'TimeWizard zero-lag extension' },
      { name: 'Responsive Design', proof: 'Desktop & mobile fluid grids' }
    ],
    architecture: [
      { name: 'Layered Architecture', proof: 'Presentation / Logic / Data separation' },
      { name: 'SRS Authoring', proof: 'Functional & non-functional specs' },
      { name: 'UML Class Diagrams', proof: 'Object modeling for Arooohi' },
      { name: 'Agile Sprint Planning', proof: '5-sprint delivery & acceptance criteria' }
    ],
    fundamentals: [
      { name: 'Data Structures & Algorithms', proof: '250+ Codeforces problems' },
      { name: 'Git & GitHub', proof: 'Team collaboration & workflows' },
      { name: 'Chrome DevTools', proof: 'Debugging & performance profiling' },
      { name: 'ML Integration', proof: 'XGBoost + LightGBM + SHAP' }
    ]
  };

  const CHALLENGE_QUESTIONS = [
    {
      q: 'How does Arooohi keep its simulated bKash wallet balance consistent with transactions?',
      options: [
        'Client updates localStorage before API response',
        'Server confirms payment status prior to crediting wallet',
        'Daily cron recalculation'
      ],
      answer: 1,
      explain: 'Correct — server-side verification before crediting ensures ledger consistency.'
    },
    {
      q: 'What ML ensemble powers PrevDengue’s 2–4 week outbreak forecasts across 64 districts?',
      options: [
        'XGBoost + LightGBM with SHAP explanations',
        'Static K-Means clustering',
        'Manual spreadsheet thresholds'
      ],
      answer: 0,
      explain: 'Exact — XGBoost + LightGBM ensemble with SHAP explainability.'
    },
    {
      q: 'Which milestones belong to Sami in 2026?',
      options: [
        '50 Codeforces · 20th ETO',
        '250+ Codeforces · 6th Globally ETO 2026 · 1st RIMES Mapathon',
        '100 LeetCode only'
      ],
      answer: 1,
      explain: 'Verified — 250+ Codeforces, 6th Globally ETO 2026, and 1st RIMES Mapathon.'
    }
  ];

  const ACHIEVEMENTS = [
    { id: 'explorer', title: 'Notebook Explorer', xp: 40, desc: 'Scroll through the studio notebook.' },
    { id: 'inspector', title: 'Spec Reader', xp: 50, desc: 'Open any project SPEC NOTE.' },
    { id: 'passcode', title: 'Secret Passcode', xp: 50, desc: 'Unlock the ■■■■■■ secret note.' },
    { id: 'terminal', title: 'CLI Operator', xp: 50, desc: 'Run a command in SAMI-SHELL.' },
    { id: 'trial', title: 'Trial Cleared', xp: 110, desc: 'Complete the 3-step System Trial.' }
  ];

  const MAX_XP = 300;
  const state = {
    xp: 0,
    unlocked: new Set(),
    inspected: new Set(),
    themeMode: 'auto',
    soundOn: false,
    audioCtx: null,
    soundTimer: null,
    challengeIdx: -1,
    challengeScore: 0,
    solidMode: false
  };

  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    sx: window.innerWidth * 0.5,
    sy: window.innerHeight * 0.5,
    vx: 0,
    vy: 0,
    inside: false,
    lastMove: 0
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));

  /* ---------- TEXT SCRAMBLE WITH #C0FE04 FLASH (25fps / 40ms) ---------- */
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*+-=?/<>';
  function scrambleText(el, finalText, duration = 420) {
    if (!el || prefersReducedMotion) {
      if (el) el.textContent = finalText;
      return;
    }
    const start = performance.now();
    if (el._scrambleTimer) clearInterval(el._scrambleTimer);

    el._scrambleTimer = setInterval(() => {
      const elapsed = performance.now() - start;
      const p = Math.min(1, elapsed / duration);
      const revealed = Math.floor(p * finalText.length);
      let html = '';
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (i < revealed || ch === ' ') {
          html += ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch;
        } else {
          const rnd = CHARS[Math.floor(Math.random() * CHARS.length)];
          const safe = rnd === '<' ? '&lt;' : rnd === '>' ? '&gt;' : rnd === '&' ? '&amp;' : rnd;
          html += `<span class="scramble-flash">${safe}</span>`;
        }
      }
      el.innerHTML = html;
      if (p >= 1) {
        clearInterval(el._scrambleTimer);
        el.textContent = finalText;
      }
    }, 40);
  }

  /* ---------- AUDIO ---------- */
  function playTone(freq = 540, duration = 0.06) {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!state.audioCtx) state.audioCtx = new Ctx();
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.035, state.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, state.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(state.audioCtx.destination);
      osc.start();
      osc.stop(state.audioCtx.currentTime + duration);
    } catch (_) { /* ignore */ }
  }

  /* ---------- THEME [A / L / D] ---------- */
  function applyTheme(mode) {
    state.themeMode = mode;
    const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = mode === 'auto' ? (isSystemDark ? 'dark' : 'light') : mode;
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(resolved);

    const code = mode === 'auto' ? 'A' : mode === 'light' ? 'L' : 'D';
    const label = `THEME[${code}]`;
    const btn = document.getElementById('theme-toggle');
    const mBtn = document.getElementById('mobile-theme-btn');
    if (btn) scrambleText(btn, label, 280);
    if (mBtn) mBtn.textContent = label;
  }

  /* ---------- SYSTEM A: 16px PIXEL-GRID NEON LIME CURSOR TRAIL ---------- */
  function initCursorTrailCanvas() {
    const canvas = document.getElementById('cursor-canvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    const PIXEL = 16;
    const MAX_TRAIL = 14;
    const trail = [];
    let lastCellKey = '';
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    window.addEventListener('pointermove', (e) => {
      if (!state.solidMode) return;
      const gx = Math.floor(e.clientX / PIXEL);
      const gy = Math.floor(e.clientY / PIXEL);
      const key = `${gx},${gy}`;
      if (key !== lastCellKey) {
        lastCellKey = key;
        trail.unshift({ gx, gy, strength: 1.0 });
        if (trail.length > MAX_TRAIL) trail.pop();
      }
    }, { passive: true });

    let prev = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      ctx.clearRect(0, 0, w, h);

      if (trail.length) {
        for (let i = trail.length - 1; i >= 0; i--) {
          const cell = trail[i];
          cell.strength = damp(cell.strength, 0, 2.2, dt);
          if (cell.strength < 0.02) {
            trail.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = state.solidMode ? cell.strength * 0.92 : cell.strength * 0.25;
          ctx.fillStyle = '#C0FE04';
          ctx.fillRect(cell.gx * PIXEL + 1, cell.gy * PIXEL + 1, PIXEL - 2, PIXEL - 2);
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- SYSTEM B/C/D: HERO & FOOTER 3D SKY + FLUID RIPPLE + 3D CURSOR ARROW + CLICK-BURST STICKERS + WARP ---------- */
  function initSceneCanvas() {
    const canvas = document.getElementById('scene-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // Ambient floating stickers
    const ambientStickers = [
      { x: 0.15, y: 0.44, r: 28, label: ':)', bg: '#FACC15', fg: '#000', rot: -0.25 },
      { x: 0.80, y: 0.36, r: 30, label: '</>', bg: '#C0FE04', fg: '#000', rot: 0.18 },
      { x: 0.27, y: 0.63, r: 24, label: '♥', bg: '#F472B6', fg: '#fff', rot: -0.14 },
      { x: 0.68, y: 0.60, r: 32, label: 'SAMI', bg: '#38BDF8', fg: '#000', rot: 0.12 },
      { x: 0.49, y: 0.29, r: 22, label: '★', bg: '#FB923C', fg: '#000', rot: 0.2 }
    ];

    // Click-burst falling stickers (12 per click on Hero/Footer, max 384)
    const burstStickers = [];
    const STICKER_PALETTE = [
      { label: ':)', bg: '#FACC15', fg: '#000' },
      { label: '</>', bg: '#C0FE04', fg: '#000' },
      { label: '♥', bg: '#F472B6', fg: '#fff' },
      { label: '★', bg: '#FB923C', fg: '#000' },
      { label: '01', bg: '#38BDF8', fg: '#000' },
      { label: 'DEV', bg: '#A78BFA', fg: '#000' }
    ];

    // Fluid push ripples along cursor velocity (sleeps after 600ms idle)
    const fluidRipples = [];

    const warpStars = Array.from({ length: 160 }, (_, i) => ({
      angle: (i / 160) * Math.PI * 2 + Math.random() * 0.08,
      dist: Math.random() * 0.9 + 0.05,
      baseSpeed: Math.random() * 0.01 + 0.005,
      color: ['#38BDF8', '#2563EB', '#A855F7', '#EC4899'][i % 4]
    }));

    // Track pointer drag threshold (4px) so text selection/drags don't burst stickers
    let downX = 0;
    let downY = 0;
    window.addEventListener('pointerdown', (e) => {
      downX = e.clientX;
      downY = e.clientY;
    }, { passive: true });

    window.addEventListener('click', (e) => {
      if (prefersReducedMotion || state.solidMode) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) return;
      if (e.target.closest('a, button, input, .modal-sheet')) return;

      for (let i = 0; i < 12; i++) {
        if (burstStickers.length >= 384) burstStickers.shift();
        const item = STICKER_PALETTE[i % STICKER_PALETTE.length];
        const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.4;
        const spread = 20 + Math.random() * 75;
        burstStickers.push({
          x: e.clientX + Math.cos(angle) * spread,
          y: e.clientY + Math.sin(angle) * spread * 0.7,
          vy: (65 + Math.random() * 70),
          vx: (Math.random() - 0.5) * 40,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 1.6,
          swayPhase: Math.random() * Math.PI * 2,
          r: 18 + Math.random() * 8,
          age: 0,
          maxAge: 3.4 + Math.random() * 1.2,
          ...item
        });
      }
      playTone(760, 0.05);
    });

    window.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion) return;
      const now = performance.now();
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      const speed = Math.hypot(dx, dy);
      pointer.vx = dx;
      pointer.vy = dy;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      pointer.lastMove = now;

      if (!state.solidMode && speed > 2) {
        fluidRipples.push({
          x: e.clientX,
          y: e.clientY,
          vx: dx * 0.45,
          vy: dy * 0.45,
          r: 22,
          alpha: Math.min(0.45, speed * 0.015)
        });
        if (fluidRipples.length > 26) fluidRipples.shift();
      }
    }, { passive: true });

    window.addEventListener('mouseleave', () => { pointer.inside = false; });
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const warpEl = document.getElementById('warp-showcase');
    const loadStart = performance.now();
    let prev = loadStart;

    function render(now) {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const t = now * 0.001;

      // Damped pointer smoothing (0.18 inside, 0.05 return to center on leave)
      const lag = pointer.inside ? 10 : 3;
      const tx = pointer.inside ? pointer.x : w * 0.5;
      const ty = pointer.inside ? pointer.y : h * 0.5;
      pointer.sx = damp(pointer.sx, tx, lag, dt);
      pointer.sy = damp(pointer.sy, ty, lag, dt);

      const nx = (pointer.sx / Math.max(1, w) - 0.5) * 2; // -1..1
      const ny = (pointer.sy / Math.max(1, h) - 0.5) * 2;

      // Camera entrance zoom (1.2s cubic ease)
      const introP = Math.min(1, (now - loadStart) / 1200);
      const introEase = 1 - Math.pow(1 - introP, 3);
      const zoomScale = 0.78 + 0.22 * introEase;

      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.classList.contains('dark');
      const warpRect = warpEl ? warpEl.getBoundingClientRect() : null;
      const inWarp = warpRect && warpRect.top < h && warpRect.bottom > h * 0.35;

      if (inWarp) {
        const wp = Math.min(1, Math.max(0, -warpRect.top / Math.max(1, warpRect.height - h)));
        const grad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, Math.max(w, h) * 0.75);
        grad.addColorStop(0, wp > 0.35 ? '#000000' : '#053C66');
        grad.addColorStop(1, '#000000');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Scroll-driven warp acceleration (0.7 -> 3.6) + spin (0 -> 180deg)
        const speedMult = 0.7 + wp * 2.9;
        const spin = wp * Math.PI;
        const keepCount = Math.floor(warpStars.length * (0.25 + wp * 0.75));
        const cx = w / 2 - nx * 45;
        const cy = h / 2 - ny * 35;

        for (let i = 0; i < keepCount; i++) {
          const s = warpStars[i];
          if (!prefersReducedMotion) s.dist += s.baseSpeed * speedMult;
          if (s.dist > 1.25) s.dist = 0.04;
          const ang = s.angle + spin * 0.25;
          const len = Math.max(w, h) * 0.7;
          const x1 = cx + Math.cos(ang) * (s.dist * len);
          const y1 = cy + Math.sin(ang) * (s.dist * len);
          const streak = 0.06 + wp * 0.14;
          const x2 = cx + Math.cos(ang) * ((s.dist + streak) * len);
          const y2 = cy + Math.sin(ang) * ((s.dist + streak) * len);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 1.4 + s.dist * (2 + wp * 2.2);
          ctx.stroke();
        }
      } else {
        // Sky-blue volumetric backdrop
        const sky = ctx.createLinearGradient(0, 0, w, h);
        if (isDark) {
          sky.addColorStop(0, '#071440');
          sky.addColorStop(1, '#091A4F');
        } else {
          sky.addColorStop(0, '#B9DCFF');
          sky.addColorStop(0.55, '#DCEEFF');
          sky.addColorStop(1, '#FBFAF4');
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // 6-Ray Volumetric Lens Flare tracking smoothed pointer
        ctx.save();
        ctx.globalAlpha = isDark ? 0.09 : 0.28;
        ctx.fillStyle = isDark ? '#38BDF8' : '#FFFFFF';
        for (let i = 0; i < 6; i++) {
          const offset = (i - 0.5) * (w * 0.19) - nx * 45;
          ctx.beginPath();
          ctx.moveTo(offset - 100, 0);
          ctx.lineTo(offset + 45, 0);
          ctx.lineTo(offset + 310 + ny * 35, h);
          ctx.lineTo(offset + 140 + ny * 35, h);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Chromatic lens flare halo near pointer
        if (now - pointer.lastMove < 1200) {
          const rg = ctx.createRadialGradient(pointer.sx, pointer.sy, 4, pointer.sx, pointer.sy, 170);
          rg.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.45)');
          rg.addColorStop(0.5, 'rgba(192, 254, 4, 0.08)');
          rg.addColorStop(1, 'transparent');
          ctx.fillStyle = rg;
          ctx.fillRect(0, 0, w, h);
        }

        // Fluid push chromatic ripples (auto-sleep >600ms idle)
        for (let i = fluidRipples.length - 1; i >= 0; i--) {
          const rp = fluidRipples[i];
          rp.x += rp.vx;
          rp.y += rp.vy;
          rp.vx *= 0.92;
          rp.vy *= 0.92;
          rp.r += 3.2;
          rp.alpha *= 0.92;
          if (rp.alpha < 0.01) {
            fluidRipples.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = rp.alpha;
          ctx.strokeStyle = i % 2 === 0 ? '#38BDF8' : '#C0FE04';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Glossy 3D "hello" / "craft" centerpiece with orbiting specular highlight + bobbing
        const bobY = prefersReducedMotion ? 0 : (Math.sin(t * 1.2) * 8 + Math.sin(t * 0.6) * 3);
        const cx = w / 2 - nx * 26;
        const cy = h * 0.52 + bobY - ny * 18;
        const isFooter = window.scrollY > document.documentElement.scrollHeight - h * 1.4;
        const word = isFooter ? 'craft' : 'hello';

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(zoomScale, zoomScale);
        ctx.rotate(nx * 0.03);
        ctx.font = `italic 400 ${Math.min(w * 0.22, 260)}px "Instrument Serif", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Specular light orbits opposite pointer
        const lx = -nx * 200;
        const ly = -ny * 110;
        const g = ctx.createLinearGradient(lx - 180, ly - 90, lx + 220, ly + 110);
        g.addColorStop(0, '#93C5FD');
        g.addColorStop(0.45, '#2563EB');
        g.addColorStop(1, '#1E3A8A');
        ctx.shadowColor = 'rgba(37, 99, 235, 0.35)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 18;
        ctx.fillStyle = g;
        ctx.fillText(word, 0, 0);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 3;
        ctx.strokeText(word, 0, 0);
        ctx.restore();

        // Floating 3D glossy blue cursor arrow (tilts & spins on scroll exit like cursor.glb)
        const scrollRatio = Math.min(1, window.scrollY / Math.max(1, h * 0.9));
        const curX = w * 0.63 - nx * 34;
        const curY = h * 0.44 + bobY * 1.3 - ny * 24 - scrollRatio * 90;
        ctx.save();
        ctx.translate(curX, curY);
        ctx.rotate(0.65 + scrollRatio * Math.PI * 4 + nx * 0.25);
        ctx.scale(zoomScale, zoomScale);
        ctx.beginPath();
        ctx.moveTo(0, -24);
        ctx.lineTo(18, 16);
        ctx.lineTo(4, 10);
        ctx.lineTo(0, 22);
        ctx.lineTo(-4, 10);
        ctx.lineTo(-18, 16);
        ctx.closePath();
        ctx.fillStyle = '#3B82F6';
        ctx.shadowColor = 'rgba(37, 99, 235, 0.4)';
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // Ambient floating 3D stickers
        ambientStickers.forEach((st, idx) => {
          const bob = prefersReducedMotion ? 0 : Math.sin(t * 1.5 + idx) * 9;
          const sx = st.x * w - nx * (18 + idx * 6);
          const sy = st.y * h + bob - ny * (14 + idx * 4);
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(st.rot + nx * 0.18);
          ctx.beginPath();
          ctx.arc(0, 0, st.r, 0, Math.PI * 2);
          ctx.fillStyle = st.bg;
          ctx.shadowColor = 'rgba(0,0,0,0.22)';
          ctx.shadowBlur = 14;
          ctx.shadowOffsetY = 6;
          ctx.fill();
          ctx.fillStyle = st.fg;
          ctx.font = '600 12px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(st.label, 0, 1);
          ctx.restore();
        });

        // Click-burst falling stickers with wind sway & pop-in/fade-out
        for (let i = burstStickers.length - 1; i >= 0; i--) {
          const b = burstStickers[i];
          b.age += dt;
          if (b.age >= b.maxAge) {
            burstStickers.splice(i, 1);
            continue;
          }
          const life = b.age / b.maxAge;
          const popScale = life < 0.06 ? life / 0.06 : 1;
          const fadeAlpha = life > 0.85 ? (1 - life) / 0.15 : 1;
          b.x += (b.vx + Math.sin(t * 2.2 + b.swayPhase) * 32) * dt;
          b.y += b.vy * dt;
          b.rot += b.rotSpeed * dt;

          ctx.save();
          ctx.globalAlpha = Math.max(0, fadeAlpha);
          ctx.translate(b.x, b.y);
          ctx.rotate(b.rot);
          ctx.scale(popScale, popScale);
          ctx.beginPath();
          ctx.arc(0, 0, b.r, 0, Math.PI * 2);
          ctx.fillStyle = b.bg;
          ctx.shadowColor = 'rgba(0,0,0,0.2)';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.fillStyle = b.fg;
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(b.label, 0, 1);
          ctx.restore();
        }
      }

      if (!prefersReducedMotion) requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  /* ---------- 18px PIXELATED RADIAL IRIS WIPE + SCROLL VELOCITY CURL ON CARDS ---------- */
  function initCardAnimations() {
    const cards = Array.from(document.querySelectorAll('.project-card'));
    const PIXEL = 18;

    cards.forEach((card) => {
      const media = card.querySelector('.card-media');
      if (!media || prefersReducedMotion) return;

      const wipeCanvas = document.createElement('canvas');
      wipeCanvas.className = 'pixel-wipe-canvas';
      wipeCanvas.setAttribute('aria-hidden', 'true');
      media.appendChild(wipeCanvas);

      const wctx = wipeCanvas.getContext('2d');
      let progress = 0;
      let target = 0;
      let rafId = null;

      function sizeCanvas() {
        const rect = media.getBoundingClientRect();
        wipeCanvas.width = Math.max(1, Math.round(rect.width));
        wipeCanvas.height = Math.max(1, Math.round(rect.height));
      }
      sizeCanvas();
      window.addEventListener('resize', sizeCanvas);

      function drawWipe() {
        progress += (target - progress) * 0.18;
        if (Math.abs(target - progress) < 0.005) progress = target;

        const cw = wipeCanvas.width;
        const ch = wipeCanvas.height;
        wctx.clearRect(0, 0, cw, ch);

        card.classList.toggle('is-revealed', progress > 0.55);

        if (progress > 0.01 && progress < 0.99) {
          const ease = 0.5 - 0.5 * Math.cos(Math.PI * progress);
          const cols = Math.ceil(cw / PIXEL);
          const rows = Math.ceil(ch / PIXEL);
          const cx = cols / 2;
          const cy = rows / 2;
          const maxDist = Math.hypot(cx, cy);
          const radius = ease * (maxDist + 2);

          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const d = Math.hypot(c + 0.5 - cx, r + 0.5 - cy);
              const edge = radius - d;
              if (edge > 0 && edge < 2.2) {
                wctx.fillStyle = edge < 0.9 ? '#C0FE04' : '#0B0D0E';
                wctx.fillRect(c * PIXEL, r * PIXEL, PIXEL - 1, PIXEL - 1);
              }
            }
          }
        }

        if (progress !== target) rafId = requestAnimationFrame(drawWipe);
        else rafId = null;
      }

      const startWipe = (val) => {
        target = val;
        if (!rafId) rafId = requestAnimationFrame(drawWipe);
      };

      card.addEventListener('mouseenter', () => startWipe(1));
      card.addEventListener('mouseleave', () => startWipe(0));
      card.addEventListener('focusin', () => startWipe(1));
      card.addEventListener('focusout', () => startWipe(0));
    });

    // Scroll velocity wave curl (attack 0.025s, release 0.175s)
    if (!prefersReducedMotion) {
      let lastScroll = window.scrollY;
      let vel = 0;
      let prevTime = performance.now();

      function curlLoop(now) {
        const dt = Math.min(0.05, (now - prevTime) / 1000);
        prevTime = now;
        const curY = window.scrollY;
        const rawVel = Math.max(-60, Math.min(60, (curY - lastScroll) / Math.max(0.008, dt) * 0.015));
        lastScroll = curY;

        const lambda = Math.abs(rawVel) > Math.abs(vel) ? 20 : 6;
        vel = damp(vel, rawVel, lambda, dt);
        const skew = Math.max(-2.4, Math.min(2.4, vel * 0.08));

        if (Math.abs(skew) > 0.02) {
          cards.forEach((c, idx) => {
            const dir = idx % 2 === 0 ? 1 : -0.8;
            c.style.transform = `skewY(${(skew * dir).toFixed(2)}deg)`;
          });
        } else {
          cards.forEach((c) => {
            if (c.style.transform) c.style.transform = '';
          });
        }
        requestAnimationFrame(curlLoop);
      }
      requestAnimationFrame(curlLoop);
    }
  }

  /* ---------- HUD: CLOCK, CURSOR COORDS, SCROLL PROGRESS ---------- */
  function initHud() {
    const clockEl = document.getElementById('hud-clock');
    const mClockEl = document.getElementById('mobile-clock');
    const coordsEl = document.getElementById('hud-coords');
    const scrollRail = document.getElementById('scroll-rail');
    const scrollPill = document.getElementById('scroll-pill');
    const ringCircle = document.getElementById('scroll-ring-circle');
    const footerEl = document.getElementById('contact');
    const warpEl = document.getElementById('warp-showcase');
    const bioEl = document.getElementById('about');

    // Initial HUD scramble entrance (300ms delay like haoqi.design)
    setTimeout(() => {
      document.querySelectorAll('.hud-brand, .hud-nav a').forEach((el) => {
        if (el.dataset.text) scrambleText(el, el.dataset.text, 420);
      });
    }, 300);

    if (coordsEl) {
      coordsEl.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    function updateClock() {
      const now = new Date();
      const t = now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false });
      const atFooter = footerEl && footerEl.getBoundingClientRect().top < window.innerHeight * 0.55;
      if (clockEl) clockEl.textContent = atFooter ? 'SAMI (C) 2026' : `GMT+6 BD ${t} 26°C`;
      if (mClockEl) mClockEl.textContent = `${t} 26°C`;
    }
    updateClock();
    setInterval(updateClock, 5000);

    window.addEventListener('mousemove', (e) => {
      if (!coordsEl) return;
      const x = String(Math.round(e.clientX)).padStart(4, '0');
      const y = String(Math.round(e.clientY)).padStart(4, '0');
      coordsEl.textContent = `${x} X ${y} Y`;
    }, { passive: true });

    const warpHeadline = document.getElementById('warp-headline');
    const warpFloaters = document.getElementById('warp-floaters');
    let currentPhase = 0;

    function onScroll() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const pct = Math.max(0, Math.min(1, y / maxScroll));

      if (y > 320) unlockAchievement('explorer');
      if (scrollRail) scrollRail.classList.toggle('is-visible', y > 120);
      if (scrollPill) {
        const y1 = 6 + pct * 152;
        scrollPill.setAttribute('d', `M 16 ${y1.toFixed(1)} V ${(y1 + 36).toFixed(1)}`);
      }
      if (ringCircle) {
        ringCircle.setAttribute('stroke-dashoffset', String(75.4 * (1 - pct)));
      }

      // Track whether cursor is inside solid paper sections (Bio, Selected Work, Lab)
      if (bioEl && warpEl) {
        const bioTop = bioEl.getBoundingClientRect().top;
        const warpTop = warpEl.getBoundingClientRect().top;
        state.solidMode = bioTop <= window.innerHeight * 0.7 && warpTop > window.innerHeight * 0.35;
      }

      // Warp section color & headline phase
      if (warpEl) {
        const rect = warpEl.getBoundingClientRect();
        const inWarp = rect.top <= 42 && rect.bottom >= 64;
        document.documentElement.classList.toggle('warp-active', inWarp);

        if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
          const wp = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
          const phase = wp < 0.28 ? 1 : wp < 0.56 ? 2 : wp < 0.8 ? 3 : 4;
          if (phase !== currentPhase) {
            currentPhase = phase;
            if (phase === 1) {
              warpFloaters.classList.remove('is-visible');
              warpHeadline.style.opacity = '1';
              scrambleText(warpHeadline, 'INNOVATE WITH PURPOSE', 450);
            } else if (phase === 2) {
              warpFloaters.classList.remove('is-visible');
              warpHeadline.style.opacity = '1';
              scrambleText(warpHeadline, 'ENGINEER WITH PRECISION', 450);
            } else if (phase === 3) {
              warpFloaters.classList.remove('is-visible');
              warpHeadline.style.opacity = '1';
              scrambleText(warpHeadline, 'FUTURE-FIRST ALWAYS', 450);
            } else {
              warpHeadline.style.opacity = '0';
              warpFloaters.classList.add('is-visible');
            }
          }
        }
      }
      updateClock();
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- XP & ACHIEVEMENTS ---------- */
  const toastStack = document.getElementById('toast-stack');
  const hudXpNum = document.getElementById('hud-xp-num');

  function showToast(title, msg) {
    if (!toastStack) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.innerHTML = `<strong>${title}</strong><div>${msg}</div>`;
    toastStack.appendChild(item);
    setTimeout(() => item.remove(), 3400);
  }

  function unlockAchievement(id) {
    if (state.unlocked.has(id)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return;
    state.unlocked.add(id);
    state.xp = Math.min(MAX_XP, state.xp + def.xp);
    if (hudXpNum) hudXpNum.textContent = String(state.xp).padStart(3, '0');
    playTone(720, 0.08);
    showToast(`+${def.xp} XP // ${def.title.toUpperCase()}`, def.desc);
    if (state.xp >= MAX_XP) launchConfetti();
  }

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#C0FE04', '#2563EB', '#F472B6', '#FACC15', '#FFFFFF'];
    const parts = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 100,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 4 + 3,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 120
    }));
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of parts) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.life -= 1;
        ctx.globalAlpha = Math.max(0, p.life / 120);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
      }
      ctx.globalAlpha = 1;
      if (alive) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(step);
  }

  /* ---------- INIT SECTIONS & MODALS ---------- */
  function initInteractions() {
    document.querySelectorAll('.scramble-hover').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        scrambleText(el, el.dataset.text || el.textContent, 300);
      });
    });

    const bioEl = document.getElementById('about');
    if (bioEl && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) bioEl.classList.add('in-view');
        });
      }, { threshold: 0.25 });
      obs.observe(bioEl);
    } else if (bioEl) {
      bioEl.classList.add('in-view');
    }

    const passBtn = document.getElementById('passcode-btn');
    if (passBtn) {
      passBtn.addEventListener('click', () => {
        scrambleText(passBtn, "BRACU'27", 360);
        unlockAchievement('passcode');
        showToast('CLASSIFIED NOTE REVEALED', '250+ Codeforces · RIMES Champion · 6th Globally ETO 2026');
      });
    }

    const themeBtn = document.getElementById('theme-toggle');
    const mThemeBtn = document.getElementById('mobile-theme-btn');
    const cycleTheme = () => {
      const next = state.themeMode === 'auto' ? 'light' : state.themeMode === 'light' ? 'dark' : 'auto';
      applyTheme(next);
      playTone(500, 0.05);
    };
    if (themeBtn) themeBtn.addEventListener('click', cycleTheme);
    if (mThemeBtn) mThemeBtn.addEventListener('click', cycleTheme);
    applyTheme('auto');

    const soundBtn = document.getElementById('sound-toggle');
    const mSoundBtn = document.getElementById('mobile-sound-btn');
    const frames = ['SOUND[/]', 'SOUND[-]', 'SOUND[\\]', 'SOUND[|]'];
    let fIdx = 0;
    const toggleSound = () => {
      state.soundOn = !state.soundOn;
      if (soundBtn) soundBtn.setAttribute('aria-pressed', String(state.soundOn));
      clearInterval(state.soundTimer);
      if (state.soundOn) {
        playTone(640, 0.08);
        state.soundTimer = setInterval(() => {
          fIdx = (fIdx + 1) % frames.length;
          if (soundBtn) soundBtn.textContent = frames[fIdx];
          if (mSoundBtn) mSoundBtn.textContent = frames[fIdx];
        }, 250);
      } else {
        if (soundBtn) soundBtn.textContent = 'SOUND[/]';
        if (mSoundBtn) mSoundBtn.textContent = 'SOUND[-]';
      }
    };
    if (soundBtn) soundBtn.addEventListener('click', toggleSound);
    if (mSoundBtn) mSoundBtn.addEventListener('click', toggleSound);

    const burger = document.getElementById('mobile-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (burger && drawer) {
      burger.addEventListener('click', () => {
        const open = drawer.hidden;
        drawer.hidden = !open;
        burger.setAttribute('aria-expanded', String(open));
      });
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          drawer.hidden = true;
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const modal = document.getElementById('quest-modal');
    const closeBtn = document.getElementById('close-quest-modal');
    const mBadge = document.getElementById('modal-quest-badge');
    const mTitle = document.getElementById('modal-quest-title');
    const mSub = document.getElementById('modal-quest-sub');
    const mBody = document.getElementById('modal-quest-body');
    const mFooter = document.getElementById('modal-quest-footer');

    document.querySelectorAll('.card-spec-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.questId;
        const data = QUEST_DATA[id];
        if (!data || !modal) return;
        mBadge.textContent = data.badge;
        mTitle.textContent = data.title;
        mSub.textContent = data.subtitle;
        mBody.innerHTML = `
          <p>${data.summary}</p>
          <h4>Architecture &amp; Deliverables</h4>
          <ul>${data.architecture.map((line) => `<li>${line}</li>`).join('')}</ul>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px">${data.stack.map((s) => `<span class="chip-btn">${s}</span>`).join('')}</div>
        `;
        mFooter.innerHTML = `
          <a href="${data.primaryUrl}" target="_blank" rel="noopener noreferrer" class="dotted-box xp-hud-btn">${data.primaryLabel}</a>
          <button type="button" class="dotted-box" id="modal-done-btn">CLOSE</button>
        `;
        document.getElementById('modal-done-btn').addEventListener('click', () => (modal.hidden = true));
        modal.hidden = false;
        if (!state.inspected.has(id)) {
          state.inspected.add(id);
          btn.textContent = 'SPEC READ ✓';
        }
        unlockAchievement('inspector');
      });
    });

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => (modal.hidden = true));
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
    }

    const achBtn = document.getElementById('xp-trigger');
    const achModal = document.getElementById('achievements-modal');
    const achClose = document.getElementById('close-achievements-modal');
    const achList = document.getElementById('achievements-list');
    const achLabel = document.getElementById('ach-level-label');

    if (achBtn && achModal) {
      achBtn.addEventListener('click', () => {
        achLabel.textContent = `XP ${state.xp}/${MAX_XP} · ${state.unlocked.size}/${ACHIEVEMENTS.length} BADGES`;
        achList.innerHTML = ACHIEVEMENTS.map((a) => {
          const done = state.unlocked.has(a.id);
          return `
            <div class="ach-item ${done ? 'is-unlocked' : ''}">
              <div><span class="ach-title">${a.title}</span><span class="ach-desc">${a.desc}</span></div>
              <span class="ach-status">${done ? 'UNLOCKED ✓' : `+${a.xp} XP`}</span>
            </div>
          `;
        }).join('');
        achModal.hidden = false;
      });
      achClose.addEventListener('click', () => (achModal.hidden = true));
      achModal.addEventListener('click', (e) => { if (e.target === achModal) achModal.hidden = true; });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (modal) modal.hidden = true;
        if (achModal) achModal.hidden = true;
      }
    });

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const email = btn.dataset.copy;
        try { await navigator.clipboard.writeText(email); } catch (_) { /* ignore */ }
        showToast('EMAIL COPIED', email);
        playTone(620, 0.06);
      });
    });

    const skillPanel = document.getElementById('skill-panel');
    const renderBranch = (key) => {
      const nodes = SKILL_BRANCHES[key];
      if (!skillPanel || !nodes) return;
      skillPanel.innerHTML = `<div class="skill-nodes-grid">${nodes.map((n) => `
        <div class="skill-node"><strong>${n.name}</strong><span>${n.proof}</span></div>
      `).join('')}</div>`;
    };
    renderBranch('backend');
    document.querySelectorAll('.branch-btn').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.branch-btn').forEach((b) => {
          b.classList.toggle('is-active', b === tab);
          b.setAttribute('aria-selected', String(b === tab));
        });
        renderBranch(tab.dataset.branch);
        playTone(540, 0.05);
      });
    });

    const out = document.getElementById('terminal-output');
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-input');
    const append = (txt, cls = '') => {
      const d = document.createElement('div');
      d.className = `term-line ${cls}`;
      d.textContent = txt;
      out.appendChild(d);
      out.scrollTop = out.scrollHeight;
    };
    const runCmd = (raw) => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      append(`> ${raw}`, 'term-cmd');
      if (cmd === 'help') append('whoami | projects | stack | awards | contact | clear', 'term-ok');
      else if (cmd === 'whoami') append('Mujtahidul Hasan Sami — BRAC University CSE (\'27), Dhaka.', 'term-ok');
      else if (cmd === 'projects') append('PrevDengue (Live) | Arooohi (GitHub) | CSE Helper (6,312 users) | StockSync | Taka Bachai | TimeWizard');
      else if (cmd === 'stack') append('Python (FastAPI), Java, C++, JS, SQL, React, WebSockets, PostgreSQL, UML/SRS');
      else if (cmd === 'awards') append('1st RIMES Mapathon | 6th ETO Global | 2nd NSU Cybernauts | 4th BdBO AI | 250+ Codeforces');
      else if (cmd === 'contact') append('mujtahidulhasansami@gmail.com | +880 1933-021307', 'term-ok');
      else if (cmd === 'clear') { out.innerHTML = ''; return; }
      else append(`Unknown command: ${cmd}`, 'term-warn');
      unlockAchievement('terminal');
    };
    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        runCmd(input.value);
        input.value = '';
      });
    }
    document.querySelectorAll('.chip-btn[data-cmd]').forEach((c) => c.addEventListener('click', () => runCmd(c.dataset.cmd)));

    const startBtn = document.getElementById('start-challenge-btn');
    const bodyEl = document.getElementById('challenge-body');
    const optionsEl = document.getElementById('challenge-options');
    const progressEl = document.getElementById('challenge-progress');
    const feedbackEl = document.getElementById('challenge-feedback');

    function renderQ() {
      const q = CHALLENGE_QUESTIONS[state.challengeIdx];
      progressEl.textContent = `STEP ${state.challengeIdx + 1}/3`;
      bodyEl.textContent = q.q;
      feedbackEl.textContent = '';
      optionsEl.innerHTML = '';
      q.options.forEach((opt, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice-btn';
        b.textContent = opt;
        b.addEventListener('click', () => {
          optionsEl.querySelectorAll('.choice-btn').forEach((x) => (x.disabled = true));
          if (idx === q.answer) {
            b.classList.add('is-correct');
            state.challengeScore += 1;
          } else {
            b.classList.add('is-wrong');
            optionsEl.querySelectorAll('.choice-btn')[q.answer].classList.add('is-correct');
          }
          feedbackEl.textContent = q.explain;
          playTone(idx === q.answer ? 740 : 280, 0.08);
          setTimeout(() => {
            state.challengeIdx += 1;
            if (state.challengeIdx < CHALLENGE_QUESTIONS.length) renderQ();
            else {
              progressEl.textContent = `SCORE ${state.challengeScore}/3`;
              bodyEl.textContent = `Trial complete (${state.challengeScore}/3).`;
              optionsEl.innerHTML = '<button type="button" class="dotted-box" id="retry-trial-btn">REPLAY TRIAL</button>';
              document.getElementById('retry-trial-btn').addEventListener('click', startTrial);
              unlockAchievement('trial');
            }
          }, 1200);
        });
        optionsEl.appendChild(b);
      });
    }
    function startTrial() {
      state.challengeIdx = 0;
      state.challengeScore = 0;
      renderQ();
    }
    if (startBtn) startBtn.addEventListener('click', startTrial);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHud();
    initCursorTrailCanvas();
    initSceneCanvas();
    initCardAnimations();
    initInteractions();
  });
})();
