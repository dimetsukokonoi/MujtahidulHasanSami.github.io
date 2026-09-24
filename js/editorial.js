/**
 * Mujtahidul Hasan Sami — Editorial Portfolio Logic
 * Inspired by Awwwards typography showcases & creative agency portfolios
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Switcher (Amber, Cream, Dark)
  const themeBtns = document.querySelectorAll('.theme-opt-btn');
  const savedTheme = localStorage.getItem('sami_editorial_theme') || 'amber';

  function applyTheme(theme) {
    if (theme === 'amber') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
    localStorage.setItem('sami_editorial_theme', theme);

    themeBtns.forEach(btn => {
      if (btn.getAttribute('data-theme-val') === theme) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  applyTheme(savedTheme);

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const themeVal = btn.getAttribute('data-theme-val');
      applyTheme(themeVal);
    });
  });

  // 2. Header Scroll & Active Section Spy
  const siteHeader = document.getElementById('site-header');
  const navPills = document.querySelectorAll('.nav-pill[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  function updateHeader() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    if (siteHeader) {
      if (scrollY > 40) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        current = sec.getAttribute('id');
      }
    });

    if (current) {
      navPills.forEach(pill => {
        pill.classList.remove('active-solid');
        if (pill.getAttribute('href') === `#${current}`) {
          pill.classList.add('active-solid');
        }
      });
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // 3. Interactive Hero Wordmark & Floating Deck Following Cursor (Video 00:04 - 00:06)
  const wordmarkBox = document.querySelector('.hero-wordmark-container');
  const hoverDeck = document.querySelector('.hero-hover-deck');
  const deckCards = document.querySelectorAll('.deck-card');

  if (wordmarkBox && hoverDeck) {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let isHovering = false;

    wordmarkBox.addEventListener('mouseenter', () => {
      isHovering = true;
      wordmarkBox.classList.add('is-hovered');
    });

    wordmarkBox.addEventListener('mouseleave', () => {
      isHovering = false;
      wordmarkBox.classList.remove('is-hovered');
      // Reset card transforms
      deckCards.forEach((c, idx) => {
        if (idx === 0) c.style.transform = 'translate(-70%, -50%) rotate(-8deg)';
        if (idx === 1) c.style.transform = 'translate(-30%, -45%) rotate(6deg)';
        if (idx === 2) c.style.transform = 'translate(-50%, -60%) rotate(-2deg)';
      });
    });

    wordmarkBox.addEventListener('mousemove', (e) => {
      const rect = wordmarkBox.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseX = x * 0.15;
      mouseY = y * 0.15;

      deckCards.forEach((c, idx) => {
        const factor = (idx + 1) * 0.4;
        const rot = (idx === 0 ? -8 : idx === 1 ? 6 : -2) + mouseX * 0.1;
        c.style.transform = `translate(calc(-50% + ${mouseX * factor}px), calc(-50% + ${mouseY * factor}px)) rotate(${rot}deg)`;
      });
    });
  }

  // 4. Floating Petals Subtle Animation
  const petals = document.querySelectorAll('.floating-petal');
  if (petals.length > 0) {
    window.addEventListener('mousemove', (e) => {
      const cx = (e.clientX / window.innerWidth - 0.5) * 20;
      const cy = (e.clientY / window.innerHeight - 0.5) * 20;
      petals.forEach((petal, i) => {
        const speed = (i + 1) * 0.4;
        petal.style.transform = `translate(${cx * speed}px, ${cy * speed}px) rotate(${i * 25}deg)`;
      });
    }, { passive: true });
  }

  // 5. Center Asterisk Spin Interaction
  const centerAsterisk = document.querySelector('.center-asterisk');
  if (centerAsterisk) {
    let rotation = 0;
    centerAsterisk.addEventListener('click', () => {
      rotation += 180;
      centerAsterisk.style.transform = `rotate(${rotation}deg) scale(1.2)`;
      setTimeout(() => {
        centerAsterisk.style.transform = `rotate(${rotation}deg) scale(1)`;
      }, 300);
    });
  }

  // 6. Project Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn-pill');
  const projectCards = document.querySelectorAll('.project-item-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterCategory = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        if (filterCategory === 'all' || categories.includes(filterCategory)) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 7. 1-Click Clipboard Copy with Toast Feedback
  const toast = document.getElementById('toast-notice');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const val = el.getAttribute('data-copy');
      if (!val) return;

      navigator.clipboard.writeText(val).then(() => {
        showToast(`Copied to clipboard: ${val}`);
      }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`Copied to clipboard: ${val}`);
      });
    });
  });

  // 8. Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navPillsContainer = document.querySelector('.header-nav-pills');

  if (mobileToggle && navPillsContainer) {
    mobileToggle.addEventListener('click', () => {
      navPillsContainer.classList.toggle('mobile-open');
    });

    document.querySelectorAll('.nav-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        navPillsContainer.classList.remove('mobile-open');
      });
    });
  }
});
