document.addEventListener('DOMContentLoaded', function () {

  // ===== MOBILE MENU TOGGLE =====
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('open');
      menuIcon.style.display = isOpen ? 'none' : 'block';
      closeIcon.style.display = isOpen ? 'block' : 'none';
    });

    // Close mobile menu on link click
    const mobileLinks = mobileNav.querySelectorAll('.header__mobile-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
      });
    });
  }

  // ===== SCROLL ANIMATIONS (Intersection Observer) =====
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.getAttribute('data-delay') || '0';
          el.style.animationDelay = delay + 'ms';
          el.classList.add('animated');
          observer.unobserve(el);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements immediately
    animatedElements.forEach(function (el) {
      el.style.opacity = '1';
    });
  }

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== LOAD MORE / LESS (Equipment & Materials) =====
  function setupLoadMore(gridId, btnMoreId, btnLessId, wrapperId, batchSize) {
    var grid = document.getElementById(gridId);
    var btnMore = document.getElementById(btnMoreId);
    var btnLess = document.getElementById(btnLessId);
    var wrapper = document.getElementById(wrapperId);
    if (!grid || !btnMore) return;

    var cards = grid.querySelectorAll('.equipment__card');
    var visibleCount = batchSize;

    function updateButtons() {
      var allVisible = visibleCount >= cards.length;
      var isCollapsed = visibleCount <= batchSize;

      btnMore.style.display = allVisible ? 'none' : 'inline-flex';
      if (btnLess) {
        btnLess.style.display = isCollapsed ? 'none' : 'inline-flex';
      }
    }

    // Hide cards beyond initial batch
    cards.forEach(function (card, i) {
      if (i >= batchSize) {
        card.classList.add('hidden-card');
      }
    });

    // Hide wrapper entirely if not enough cards
    if (cards.length <= batchSize && wrapper) {
      wrapper.style.display = 'none';
      return;
    }

    updateButtons();

    // Ver mais
    btnMore.addEventListener('click', function () {
      var nextBatch = visibleCount + batchSize;
      for (var i = visibleCount; i < nextBatch && i < cards.length; i++) {
        cards[i].classList.add('show-card');
        cards[i].style.opacity = '1';
      }
      visibleCount = Math.min(nextBatch, cards.length);
      updateButtons();
    });

    // Ver menos
    if (btnLess) {
      btnLess.addEventListener('click', function () {
        for (var i = batchSize; i < cards.length; i++) {
          cards[i].classList.remove('show-card');
          cards[i].classList.add('hidden-card');
          cards[i].style.opacity = '';
        }
        visibleCount = batchSize;
        updateButtons();

        // Scroll back to the grid top
        var headerHeight = document.querySelector('.header').offsetHeight;
        var gridTop = grid.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top: gridTop, behavior: 'smooth' });
      });
    }
  }

  setupLoadMore('equipment-grid', 'btn-load-equipment', 'btn-less-equipment', 'equipment-load-more', 4);
  setupLoadMore('materials-grid', 'btn-load-materials', 'btn-less-materials', 'materials-load-more', 4);

  // ===== DYNAMIC COPYRIGHT YEAR =====
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
