/* =============================================================
   COMBINED SITE JAVASCRIPT — all pages merged, duplicates removed
   ============================================================= */

/* ─────────────────────────────────────────────────────────────
   1. AOS (Animate On Scroll) — Page 1
───────────────────────────────────────────────────────────── */
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration : 700,
    once     : true,
    offset   : 80,
    easing   : 'ease-out-cubic'
  });
}

/* ─────────────────────────────────────────────────────────────
   2. PAGE LOADER — Page 1
───────────────────────────────────────────────────────────── */
window.addEventListener('load', function () {
  var loader = document.getElementById('pageLoader');
  if (loader) {
    setTimeout(function () { loader.classList.add('hidden'); }, 700);
  }
});

/* ─────────────────────────────────────────────────────────────
   3. STICKY HEADER / NAVBAR SCROLL EFFECT
      Handles both  id="navbar"  and  id="siteHeader"
───────────────────────────────────────────────────────────── */
var navbar     = document.getElementById('navbar');
var siteHeader = document.getElementById('siteHeader');

window.addEventListener('scroll', function () {
  var scrolled = window.scrollY > 50;

  if (navbar)     navbar.classList.toggle('scrolled', scrolled);
  if (siteHeader) siteHeader.classList.toggle('scrolled', window.scrollY > 10);

  /* Page 3 — .main-nav dynamic box-shadow */
  var mainNavEl = document.querySelector('.main-nav');
  if (mainNavEl) {
    mainNavEl.style.boxShadow = window.scrollY > 10
      ? '0 4px 24px rgba(15,127,179,0.18)'
      : '0 2px 18px rgba(15,127,179,0.10)';
  }
}, { passive: true });

/* ─────────────────────────────────────────────────────────────
   4. HAMBURGER / MOBILE NAV TOGGLE
      Handles all nav ID variants used across pages
───────────────────────────────────────────────────────────── */
function initHamburger(hamburgerSelector, menuSelector, useIconToggle) {
  var btn  = typeof hamburgerSelector === 'string'
               ? document.getElementById(hamburgerSelector)
               : hamburgerSelector;
  var menu = typeof menuSelector === 'string'
               ? document.getElementById(menuSelector)
               : menuSelector;

  if (!btn || !menu) return;

  btn.addEventListener('click', function () {
    var isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));

    /* Page 5 icon swap (fa-bars / fa-times) */
    if (useIconToggle) {
      btn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    }
  });

  /* Close nav when any link inside it is clicked */
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      if (useIconToggle) btn.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

/* Page 1 — hamburger / navMenu */
initHamburger('hamburger', 'navMenu');

/* Page 2 — hamburger / nav-links */
initHamburger('hamburger', 'nav-links');

/* Page 3 — hamburger / navLinks */
initHamburger('hamburger', 'navLinks');

/* Page 5 — hamburger / mobileMenu (with icon toggle) */
initHamburger('hamburger', 'mobileMenu', true);

/* Page 6 — navToggle / mainNav + close on outside click */
(function () {
  var navToggle = document.getElementById('navToggle');
  var mainNav   = document.getElementById('mainNav');
  var hdr       = document.getElementById('siteHeader');

  if (!navToggle || !mainNav) return;

  navToggle.addEventListener('click', function () {
    var isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', function (e) {
    if (hdr && !hdr.contains(e.target)) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}());

/* ─────────────────────────────────────────────────────────────
   5. ACTIVE NAV LINK ON SCROLL (IntersectionObserver) — Page 1
───────────────────────────────────────────────────────────── */
(function () {
  var navMenu  = document.getElementById('navMenu');
  var sections = document.querySelectorAll('section[id]');
  if (!navMenu || !sections.length) return;

  var links = navMenu.querySelectorAll('a[href^="#"]');

  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (l) {
        l.classList.remove('active');
        l.removeAttribute('aria-current');
      });
      var active = navMenu.querySelector('a[href="#' + entry.target.id + '"]');
      if (active) {
        active.classList.add('active');
        active.setAttribute('aria-current', 'page');
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(function (s) { sectionObserver.observe(s); });
}());

/* ─────────────────────────────────────────────────────────────
   6. SCROLL-TO-TOP BUTTON — Page 1
───────────────────────────────────────────────────────────── */
(function () {
  var scrollTopBtn = document.getElementById('scrollTop');
  if (!scrollTopBtn) return;

  window.addEventListener('scroll', function () {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  });

  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}());

/* ─────────────────────────────────────────────────────────────
   7. SCROLL REVEAL (.reveal elements) — Page 2
───────────────────────────────────────────────────────────── */
(function () {
  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(function (el) { revealObserver.observe(el); });
}());

/* ─────────────────────────────────────────────────────────────
   8. ANIMATED COUNTERS
      Handles both  .counter-num[data-target]  (Page 1)
      and           .stat-num[data-target]      (Page 2)
───────────────────────────────────────────────────────────── */
function animateCounter(el, target) {
  var duration = 1800;
  var step     = Math.ceil(target / (duration / 16));
  var current  = 0;

  function tick() {
    current = Math.min(current + step, target);

    /* Preserve any <sup> child (Page 2 variant) */
    var sup = el.querySelector('sup');
    el.textContent = current.toLocaleString();
    if (sup) el.appendChild(sup);

    if (current < target) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

(function () {
  var counterEls = document.querySelectorAll(
    '.counter-num[data-target], .stat-num[data-target]'
  );
  if (!counterEls.length) return;

  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target, parseInt(entry.target.dataset.target, 10));
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  counterEls.forEach(function (el) { counterObserver.observe(el); });
}());

/* ─────────────────────────────────────────────────────────────
   9. KEYBOARD ACCESSIBILITY — Service Cards — Page 1
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.service-card[tabindex]').forEach(function (card) {
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('focus-active');
    }
  });
});

/* ─────────────────────────────────────────────────────────────
   10. CONTACT FORM — Submit Handler
       Page 4 uses handleSubmit(btn) button-click style
       Page 6 uses a standard form submit event
───────────────────────────────────────────────────────────── */

/* Page 4 — button-click enquiry form */
window.handleSubmit = function (btn) {
  var name    = document.getElementById('name')    ? document.getElementById('name').value.trim()    : '';
  var email   = document.getElementById('email')   ? document.getElementById('email').value.trim()   : '';
  var phone   = document.getElementById('phone')   ? document.getElementById('phone').value.trim()   : '';
  var service = document.getElementById('service') ? document.getElementById('service').value        : '';

  var SVG_SEND = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
  var SVG_OK   = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>';

  if (!name || !email || !phone || !service) {
    btn.textContent   = '⚠ Please fill all required fields';
    btn.style.background = 'linear-gradient(135deg,#e53e3e,#fc8181)';
    setTimeout(function () {
      btn.innerHTML    = SVG_SEND + ' Submit Enquiry';
      btn.style.background = '';
    }, 2500);
    return;
  }

  btn.innerHTML        = SVG_OK + ' Enquiry Sent!';
  btn.style.background = 'linear-gradient(135deg,#38a169,#68d391)';
  btn.disabled         = true;

  setTimeout(function () {
    btn.innerHTML    = SVG_SEND + ' Submit Enquiry';
    btn.style.background = '';
    btn.disabled     = false;
    ['name', 'email', 'phone', 'service', 'message'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = '';
    });
  }, 3500);
};

/* Page 6 — standard form submit */
(function () {
  var contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name    = document.getElementById('name')    ? document.getElementById('name').value.trim()    : '';
    var email   = document.getElementById('email')   ? document.getElementById('email').value.trim()   : '';
    var message = document.getElementById('message') ? document.getElementById('message').value.trim() : '';

    if (!name || !email || !message) {
      alert('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    var successEl = document.getElementById('formSuccess');
    if (successEl) {
      successEl.classList.add('show');
      setTimeout(function () { successEl.classList.remove('show'); }, 6000);
    }

    contactForm.reset();
  });
}());

/* ─────────────────────────────────────────────────────────────
   11. FOOTER YEAR — auto-update
───────────────────────────────────────────────────────────── */
['year', 'footerYear'].forEach(function (id) {
  var el = document.getElementById(id);
  if (el) el.textContent = new Date().getFullYear();
});


function switchTab(btn, id) {
  document.querySelectorAll('.prod-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.prod-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
}



  (function () {
    const track = document.querySelector('.testimonials__track');
    const dots  = document.querySelectorAll('.testimonials__dot');
    const total = dots.length;
    let current = 0;
    let timer;

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function next() { goTo(current + 1); }

    function startAuto() { timer = setInterval(next, 4000); }
    function stopAuto()  { clearInterval(timer); }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); });
    });

    // Pause on hover
    track.addEventListener('mouseenter', stopAuto);
    track.addEventListener('mouseleave', startAuto);

    startAuto();
  })();

//web3forms

document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const form = e.target;
  const btn = document.getElementById('submitBtn');
  const successEl = document.getElementById('formSuccess');
  const errorEl = document.getElementById('formError');

  successEl.style.display = 'none';
  errorEl.style.display = 'none';
  btn.disabled = true;
  btn.textContent = 'Sending…';

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    if (data.success) {
      successEl.style.display = 'flex';
      form.reset();
    } else {
      errorEl.textContent = data.message || 'Something went wrong. Please try again.';
      errorEl.style.display = 'block';
    }
  } catch(err) {
    errorEl.textContent = 'Network error. Please check your connection and try again.';
    errorEl.style.display = 'block';
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane" aria-hidden="true"></i> Send Message';
  }
});