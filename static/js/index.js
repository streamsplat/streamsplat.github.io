/* ============================================================
   StreamSplat – Scroll Animations & Interactions
   ============================================================ */

// ---- Scroll fade-in observer ----
document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for fade-in elements
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ---- Tab switching ----
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.tab-group');
      const target = btn.dataset.tab;

      // Update active button
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update active tab content
      group.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
      group.querySelector(`[data-tab-content="${target}"]`).classList.add('active');
    });
  });

  // ---- BibTeX copy button ----
  const copyBtn = document.querySelector('.bibtex-copy-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const code = document.querySelector('#BibTeX pre code');
      if (code) {
        navigator.clipboard.writeText(code.textContent).then(() => {
          copyBtn.textContent = '✓ Copied!';
          setTimeout(() => { copyBtn.textContent = '📋 Copy'; }, 2000);
        });
      }
    });
  }

  // ---- Smooth scroll for nav links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Navbar burger toggle (Bulma) ----
  const burgers = document.querySelectorAll('.navbar-burger');
  burgers.forEach(burger => {
    burger.addEventListener('click', () => {
      const target = document.getElementById(burger.dataset.target);
      burger.classList.toggle('is-active');
      if (target) target.classList.toggle('is-active');
    });
  });

  // ---- Video showcase scene-pill switching ----
  document.querySelectorAll('.scene-pills').forEach(pillGroup => {
    const group = pillGroup.dataset.group;
    const showcase = pillGroup.closest('.video-showcase');
    const videos = showcase.querySelectorAll('.showcase-video');
    const pills = pillGroup.querySelectorAll('.scene-pill');

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        const idx = pill.dataset.index;

        // Pause all videos in this group, show the selected one
        videos.forEach(v => {
          v.classList.remove('active');
          v.pause();
          v.removeAttribute('data-autoplay');
        });
        pills.forEach(p => p.classList.remove('active'));

        const target = showcase.querySelector(`.showcase-video[data-index="${idx}"]`);
        target.classList.add('active');
        target.setAttribute('data-autoplay', '');
        target.play().catch(() => {});
        pill.classList.add('active');
      });
    });
  });

  // ---- Click-to-play/pause overlay for showcase videos ----
  document.querySelectorAll('.video-showcase .video-card').forEach(card => {
    // Create overlay element
    const overlay = document.createElement('div');
    overlay.className = 'video-play-overlay';
    overlay.innerHTML = '<div class="play-icon">▶</div>';
    card.appendChild(overlay);
    const icon = overlay.querySelector('.play-icon');

    card.addEventListener('click', () => {
      const video = card.querySelector('.showcase-video.active');
      if (!video) return;

      if (video.paused) {
        video.play().catch(() => {});
        icon.innerHTML = '▶';
      } else {
        video.pause();
        icon.innerHTML = '❚❚';
      }

      // Flash the icon briefly
      icon.classList.remove('fade-out');
      icon.classList.add('flash');
      setTimeout(() => {
        icon.classList.add('fade-out');
        icon.classList.remove('flash');
      }, 400);
    });
  });

  // ---- Auto-play videos when they enter the viewport ----
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting && video.classList.contains('active')) {
        video.play().catch(() => {}); // Silently fail if autoplay is blocked
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('video[data-autoplay]').forEach(video => {
    videoObserver.observe(video);
  });

  // ---- Parallax effect for hero ----
  const hero = document.querySelector('.hero-gradient-bg');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.3;
      hero.style.backgroundPositionY = `${rate}px`;
    }, { passive: true });
  }

  // ---- Counter animation for stats ----
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 1500;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          const current = (target * eased).toFixed(el.dataset.decimals || 0);
          el.textContent = current + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));
});
