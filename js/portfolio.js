document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const hero = document.getElementById('hero');
  const header = document.getElementById('site-header');
  const navigation = document.getElementById('main-navigation');
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = [...navigation.querySelectorAll('a')];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || ''));

  menuButton.hidden = false;
  function closeMenu() {
    navigation.classList.remove('is-open');
    header.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('is-open');
    header.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => { if (!header.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);

  let headerFrame = 0;
  function updateHeader() {
    header.classList.toggle('scrolled', hero.getBoundingClientRect().bottom <= header.offsetHeight);
    headerFrame = 0;
  }
  window.addEventListener('scroll', () => {
    if (!headerFrame) headerFrame = requestAnimationFrame(updateHeader);
  }, { passive: true });
  updateHeader();
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

  // Camera movement, warmth, and the blended return are encoded once in the
  // video. The browser only decodes it; no CSS scaling or per-frame JS seeking.
  const video = document.getElementById('hero-video');
  const sceneButton = document.getElementById('scene-toggle');
  let userPaused = motion.matches || saveData;
  let visible = true;
  let loaded = false;
  let failed = false;
  video.muted = true;
  video.defaultMuted = true;
  function updateSceneButton() {
    sceneButton.setAttribute('aria-pressed', String(userPaused));
    sceneButton.setAttribute('aria-label', userPaused ? 'Play background animation' : 'Pause background animation');
    sceneButton.querySelector('span').textContent = userPaused ? 'Play scene' : 'Pause scene';
  }
  function loadVideo() {
    if (loaded || failed) return;
    const smaller = window.matchMedia('(max-width: 700px)').matches || connection?.effectiveType === '3g';
    const mp4 = smaller ? video.dataset.mobileSrc : video.dataset.desktopSrc;
    const webm = smaller ? video.dataset.mobileFallbackSrc : video.dataset.fallbackSrc;
    video.src = video.canPlayType('video/mp4; codecs="avc1.640028"') ? mp4 : webm;
    video.preload = 'auto';
    video.load();
    loaded = true;
  }
  function syncScene() {
    updateSceneButton();
    if (userPaused || !visible || document.hidden || failed) {
      video.pause();
      return;
    }
    loadVideo();
    const attempt = video.play();
    if (attempt) attempt.catch(error => {
      if (error.name === 'AbortError') return;
      userPaused = true;
      updateSceneButton();
    });
  }
  video.addEventListener('playing', () => video.classList.add('is-ready'));
  video.addEventListener('error', () => {
    failed = true;
    video.classList.remove('is-ready');
    sceneButton.hidden = true;
  });
  sceneButton.hidden = false;
  sceneButton.addEventListener('click', () => { userPaused = !userPaused; syncScene(); });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    syncScene();
  }, { threshold: 0 }).observe(hero);
  document.addEventListener('visibilitychange', syncScene);
  window.addEventListener('pagehide', () => video.pause());
  window.addEventListener('pageshow', syncScene);
  motion.addEventListener('change', event => {
    userPaused = event.matches || saveData;
    syncScene();
  });
  syncScene();

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      if (saveData) return;
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.brand,.navigation,.header-actions', { y: -10, opacity: 0, duration: .7, stagger: .06 })
        .from('.hero-topline', { opacity: 0, duration: 1 }, .2)
        .from('.hero-name-line', { yPercent: 110, duration: 1.1 }, .3)
        .from('.hero-eyebrow', { y: 10, opacity: 0, duration: .8 }, .45)
        .from('.hero-intro', { y: 16, opacity: 0, duration: .9 }, .55)
        .from('.hero-footline', { opacity: 0, duration: .8 }, .8);
      document.querySelectorAll('[data-reveal]').forEach(element => {
        gsap.from(element, { y: 22, opacity: 0, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
      });
    });
  }

  const filters = [...document.querySelectorAll('.work-filter')];
  const projects = [...document.querySelectorAll('.project')];
  filters.forEach(button => button.addEventListener('click', () => {
    // Once the visitor filters the collection, keep newly shown results visible.
    if (window.ScrollTrigger) ScrollTrigger.getAll().forEach(trigger => {
      if (projects.includes(trigger.trigger)) trigger.kill();
    });
    if (window.gsap) {
      gsap.killTweensOf(projects);
      gsap.set(projects, { clearProps: 'opacity,transform' });
    }
    filters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('is-active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    projects.forEach(project => {
      project.hidden = button.dataset.filter !== 'all' && !project.dataset.category.split(' ').includes(button.dataset.filter);
    });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  const toast = document.getElementById('toast-notice');
  let toastTimer;
  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }
  async function copyText(value) {
    if (navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(value); return true; } catch (_) { /* Use the fallback. */ }
    }
    const input = document.createElement('textarea');
    input.value = value;
    input.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(input);
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (_) { /* Display the address. */ }
    input.remove();
    return copied;
  }
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const copied = await copyText(button.dataset.copy);
    showToast(copied ? 'Email address copied.' : `Copy this address: ${button.dataset.copy}`);
    button.focus({ preventScroll: true });
  }));
});
