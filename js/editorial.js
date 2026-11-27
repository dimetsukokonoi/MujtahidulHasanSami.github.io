/* Portfolio interactions and progressive cinematic media. */
document.addEventListener('DOMContentLoaded', () => {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.getElementById('hero');
  const header = document.getElementById('site-header');
  const nav = document.getElementById('main-navigation');
  const menuToggle = document.querySelector('.mobile-nav-toggle');
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const themeButtons = document.querySelectorAll('.theme-opt-btn');

  function applyTheme(value) {
    const theme = ['amber', 'cream', 'dark'].includes(value) ? value : 'dark';
    document.documentElement.dataset.theme = theme;
    themeButtons.forEach(button => {
      const active = button.dataset.themeVal === theme;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('sami_cinematic_theme', theme); } catch (_) { /* Storage is optional. */ }
  }
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('sami_cinematic_theme') || 'dark'; } catch (_) { /* Use the default. */ }
  applyTheme(savedTheme);
  themeButtons.forEach(button => button.addEventListener('click', () => applyTheme(button.dataset.themeVal)));

  function closeMenu() {
    nav.classList.remove('mobile-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('mobile-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('mobile-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);

  let headerFrame = 0;
  const updateHeader = () => {
    const heroBounds = hero.getBoundingClientRect();
    const overScene = heroBounds.top <= 1 && heroBounds.bottom > header.offsetHeight;
    header.classList.toggle('scrolled', !overScene && window.scrollY > 40);
    headerFrame = 0;
  };
  window.addEventListener('scroll', () => {
    if (!headerFrame) headerFrame = requestAnimationFrame(updateHeader);
  }, { passive: true });
  updateHeader();
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle('active-solid', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

  // Attach media only after checking motion and data preferences.
  const video = document.getElementById('hero-video');
  const sceneToggle = document.getElementById('scene-toggle');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const conserveData = Boolean(connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || ''));
  let userPaused = motionPreference.matches || conserveData;
  let heroVisible = true;
  let sourceLoaded = false;
  let mediaFailed = false;
  let sceneEnded = false;
  video.muted = true;
  video.defaultMuted = true;

  function updateSceneControl() {
    sceneToggle.setAttribute('aria-pressed', String(!sceneEnded && userPaused));
    sceneToggle.dataset.ended = String(sceneEnded);
    sceneToggle.setAttribute('aria-label', sceneEnded ? 'Replay background animation' : userPaused ? 'Play background animation' : 'Pause background animation');
    sceneToggle.querySelector('.scene-toggle-label').textContent = sceneEnded ? 'Replay scene' : userPaused ? 'Play scene' : 'Pause scene';
  }
  function loadScene() {
    if (sourceLoaded || mediaFailed) return;
    const smallerVideo = window.matchMedia('(max-width: 700px)').matches || connection?.effectiveType === '3g';
    const mp4 = smallerVideo ? video.dataset.mobileSrc : video.dataset.desktopSrc;
    const fallback = smallerVideo ? video.dataset.mobileFallbackSrc : video.dataset.fallbackSrc;
    video.src = video.canPlayType('video/mp4; codecs="avc1.640028"') ? mp4 : fallback;
    video.preload = 'auto';
    video.load();
    sourceLoaded = true;
  }
  function syncScene() {
    updateSceneControl();
    if (userPaused || !heroVisible || document.hidden || mediaFailed || sceneEnded) {
      video.pause();
      return;
    }
    loadScene();
    const attempt = video.play();
    if (attempt) attempt.catch(error => {
      if (error.name === 'AbortError') return;
      userPaused = true;
      updateSceneControl();
    });
  }
  video.addEventListener('playing', () => video.classList.add('is-playing'));
  // VID 01 contains the actual camera approach. Preserve its
  // perspective and 1x timing, then hold the close-up instead of snapping wide.
  video.addEventListener('ended', () => {
    sceneEnded = true;
    updateSceneControl();
  });
  video.addEventListener('error', () => {
    mediaFailed = true;
    video.classList.remove('is-playing');
    sceneToggle.hidden = true;
  });
  sceneToggle.hidden = false;
  sceneToggle.addEventListener('click', () => {
    if (sceneEnded) {
      video.currentTime = 0;
      sceneEnded = false;
      userPaused = false;
    } else {
      userPaused = !userPaused;
    }
    syncScene();
  });
  const heroObserver = new IntersectionObserver(entries => {
    const visible = entries[0].isIntersecting;
    if (visible && !heroVisible && sceneEnded && !userPaused) {
      video.currentTime = 0;
      sceneEnded = false;
    }
    heroVisible = visible;
    syncScene();
  }, { threshold: 0 });
  heroObserver.observe(hero);
  document.addEventListener('visibilitychange', syncScene);
  window.addEventListener('pagehide', () => video.pause());
  window.addEventListener('pageshow', syncScene);
  motionPreference.addEventListener('change', event => {
    userPaused = event.matches || conserveData;
    syncScene();
  });
  syncScene();

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const animations = gsap.matchMedia();

    animations.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.header-brand, .header-nav-pills, .header-actions', { y: -14, opacity: 0, duration: 0.85, stagger: 0.08 })
        .from('.hero-topline', { opacity: 0, y: 10, duration: 1 }, 0.2)
        .from('.hero-heading-line', { yPercent: 110, duration: 1.35 }, 0.25)
        .from('.hero-caption', { opacity: 0, y: 12, duration: 1 }, 0.55)
        .from('.hero-intro', { opacity: 0, y: 24, duration: 1 }, 0.7)
        .from('.hero-footline', { opacity: 0, duration: 1 }, 1);
      document.querySelectorAll('[data-reveal], .editorial-section-header, .about-editorial-grid, .project-item-card, .skills-editorial-grid, .honor-entry-row, .leadership-card, .contact-editorial-box').forEach(element => {
        gsap.from(element, { y: 28, opacity: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
      });
    });
  }

  const filters = document.querySelectorAll('.filter-btn-pill');
  const projects = document.querySelectorAll('.project-item-card');
  filters.forEach(button => {
    button.setAttribute('aria-pressed', String(button.classList.contains('active')));
    button.addEventListener('click', () => {
      filters.forEach(filter => {
        const active = filter === button;
        filter.classList.toggle('active', active);
        filter.setAttribute('aria-pressed', String(active));
      });
      projects.forEach(project => {
        const categories = (project.dataset.category || '').split(' ');
        project.hidden = button.dataset.filter !== 'all' && !categories.includes(button.dataset.filter);
      });
      if (window.gsap) {
        gsap.killTweensOf(projects);
        gsap.set(projects, { clearProps: 'opacity,transform' });
      }
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  const toast = document.getElementById('toast-notice');
  let toastTimeout;
  function showToast(message) {
    clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
  }
  async function copyText(value) {
    if (navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(value); return true; } catch (_) { /* Try the legacy fallback. */ }
    }
    const input = document.createElement('textarea');
    input.value = value;
    input.style.cssText = 'position:fixed;top:0;left:-9999px';
    document.body.appendChild(input);
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (_) { /* Report a failed copy honestly. */ }
    input.remove();
    return copied;
  }
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      const copied = await copyText(value);
      showToast(copied ? `Copied: ${value}` : `Please copy manually: ${value}`);
      button.focus({ preventScroll: true });
    });
  });
});
