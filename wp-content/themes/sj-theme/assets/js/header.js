(function () {
  'use strict';

  const header = document.querySelector('.sj-header');
  const burger = document.querySelector('.sj-burger');
  const mobile = document.getElementById('sj-mobile');
  const intro = document.querySelector('[data-intro]');

  if (!header) {
    return;
  }

  const narrow = window.matchMedia('(max-width: 1024px)');
  let pastHero = false;
  let ticking = false;

  function isCompact() {
    return narrow.matches || pastHero;
  }

  function updateContrast() {
    const inner = header.querySelector('.sj-header__inner');
    const rect = inner.getBoundingClientRect();
    const x = Math.min(2, window.innerWidth - 1);
    const y = Math.max(0, Math.min(window.innerHeight - 1, rect.top + rect.height / 2));
    const elements = document.elementsFromPoint(x, y);
    let light = false;

    for (const element of elements) {
      if (header.contains(element)) {
        continue;
      }

      const style = window.getComputedStyle(element);
      if (style.backgroundImage !== 'none' || element.matches('video, img, canvas')) {
        break;
      }

      const color = style.backgroundColor.match(/^rgba?\(\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\s*\)$/);
      if (!color || (color[4] !== undefined && Number(color[4]) < 0.98)) {
        continue;
      }

      const channels = color.slice(1, 4).map(function (value) {
        const channel = Number(value) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      light = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722 > 0.35;
      break;
    }

    header.classList.toggle('is-light', light);
  }

  function updateHeader() {
    updateContrast();
    ticking = false;
  }

  function syncCompact() {
    const compact = isCompact();

    header.classList.toggle('is-condensed', compact);
    updateHeader();

    if (!compact && burger && burger.getAttribute('aria-expanded') === 'true') {
      setMenu(false, false);
    }
  }

  window.addEventListener(
    'scroll',
    function () {
      if (intro && !('IntersectionObserver' in window)) {
        pastHero = intro.getBoundingClientRect().bottom <= 0;
        syncCompact();
      }

      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(updateHeader);
    },
    { passive: true }
  );

  window.addEventListener('resize', syncCompact);

  if (typeof narrow.addEventListener === 'function') {
    narrow.addEventListener('change', syncCompact);
  } else {
    narrow.addListener(syncCompact);
  }

  if (intro && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      pastHero = entries[0].boundingClientRect.bottom <= 0;
      syncCompact();
    });

    observer.observe(intro);
  }

  if (!burger || !mobile) {
    return;
  }

  const labelOpen = burger.dataset.labelOpen || 'Abrir menú';
  const labelClose = burger.dataset.labelClose || 'Cerrar menú';

  function setMenu(open, restoreFocus) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? labelClose : labelOpen);
    mobile.hidden = !open;
    document.body.classList.toggle('sj-no-scroll', open);

    if (open) {
      const firstLink = mobile.querySelector('a, button');

      if (firstLink) {
        firstLink.focus();
      }

      return;
    }

    if (restoreFocus) {
      burger.focus();
    }
  }

  function isOpen() {
    return burger.getAttribute('aria-expanded') === 'true';
  }

  function trapFocus(event) {
    if (!isOpen() || event.key !== 'Tab') {
      return;
    }

    const focusables = mobile.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    if (!focusables.length) {
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener('keydown', trapFocus);

  burger.addEventListener('click', function () {
    setMenu(!isOpen(), true);
  });

  mobile.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      setMenu(false, false);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setMenu(false, true);
    }
  });

  document.addEventListener('click', function (event) {
    if (!isOpen()) {
      return;
    }

    if (!header.contains(event.target) && !mobile.contains(event.target)) {
      setMenu(false, false);
    }
  });

  syncCompact();
})();
