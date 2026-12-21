(function () {
  'use strict';

  const items = Array.from(document.querySelectorAll('[data-proyectos-item]'));
  const dialogs = Array.from(document.querySelectorAll('[data-proyecto-dialog]'));
  const rail = document.querySelector('.sj-proyectos__rail-progress');
  const railLinks = Array.from(document.querySelectorAll('.sj-proyectos__rail-nav a'));
  const railNodes = Array.from(document.querySelectorAll('.sj-proyectos__rail-node'));
  let activeItem = null;
  let activeDialog = null;
  let activeTrigger = null;
  let ticking = false;
  const manifesto = document.querySelector('[data-proyectos-manifesto]');
  const stage = document.querySelector('.sj-proyectos__stage');
  const listSection = document.querySelector('#proyectos-lista');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pointerTicking = false;

  function setPointer(event) {
    if (!manifesto || reducedMotion.matches) return;
    const rect = manifesto.getBoundingClientRect();
    const fraction = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    manifesto.style.setProperty('--sj-pointer-x', Math.max(-1, Math.min(1, fraction)).toFixed(3));
  }

  if (manifesto && !reducedMotion.matches) {
    manifesto.addEventListener('pointermove', (event) => {
      if (pointerTicking) return;
      pointerTicking = true;
      window.requestAnimationFrame(() => {
        setPointer(event);
        pointerTicking = false;
      });
    }, { passive: true });
    manifesto.addEventListener('pointerleave', () => {
      manifesto.style.setProperty('--sj-pointer-x', '0');
    });
    if (typeof reducedMotion.addEventListener === 'function') {
      reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches) manifesto.style.setProperty('--sj-pointer-x', '0');
        updateParallax();
      });
    }
  }

  function updateParallax() {
    if (!stage || !listSection) return;
    if (reducedMotion.matches) {
      stage.style.setProperty('--sj-proyectos-exit', '0');
      return;
    }
    const top = listSection.getBoundingClientRect().top;
    const start = window.innerHeight * 0.5;
    const end = 96;
    const travel = Math.max(1, start - end);
    const visibility = Math.max(0, Math.min(1, (top - end) / travel));
    stage.style.setProperty('--sj-proyectos-exit', (1 - visibility).toFixed(3));
  }

  function setActive(item) {
    if (!item || item === activeItem) return;
    if (activeItem) activeItem.classList.remove('is-active');
    activeItem = item;
    item.classList.add('is-active');
  }

  function updateByScroll() {
    const center = window.innerHeight / 2;
    let closest = null;
    let distance = Infinity;

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const current = Math.abs(rect.top + rect.height / 2 - center);
      if (current < distance) {
        distance = current;
        closest = item;
      }
    });

    setActive(closest);
  }

  function updateRail() {
    if (!rail) return;

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const anchors = railLinks.map((link) => {
      const href = link.getAttribute('href');
      const section = document.querySelector(href);
      const node = railNodes.find((item) => item.getAttribute('data-rail-node') === href);
      if (!section || !node) return null;

      const styles = getComputedStyle(section);
      const margin = Number.parseFloat(styles.scrollMarginTop) || 0;
      const top = styles.position === 'sticky'
        ? 0
        : window.scrollY + section.getBoundingClientRect().top - margin;
      const fraction = Number.parseFloat(getComputedStyle(node).getPropertyValue('--sj-rail-node')) / 100;
      return { href, top: Math.max(0, Math.min(top, maxScroll)), fraction };
    }).filter(Boolean);

    if (!anchors.length) return;

    const y = window.scrollY;
    let active = anchors[0];
    let progress = active.fraction;

    for (let index = 1; index < anchors.length; index += 1) {
      const next = anchors[index];
      if (y + 0.5 < next.top) {
        const span = next.top - active.top;
        const local = span > 0 ? Math.max(0, Math.min(1, (y - active.top) / span)) : 1;
        progress = active.fraction + (next.fraction - active.fraction) * local;
        break;
      }
      active = next;
      progress = next.fraction;
    }

    rail.style.setProperty('--sj-scroll', progress.toFixed(4));
    railLinks.forEach((link) => {
      const selected = link.getAttribute('href') === active.href;
      link.classList.toggle('is-active', selected);
      if (selected) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    railNodes.forEach((node) => {
      node.classList.toggle('is-active', node.getAttribute('data-rail-node') === active.href);
    });
  }

  function getSlideMetrics(dialog) {
    const slides = dialog.querySelector('[data-proyectos-slides]');
    if (!slides || !slides.firstElementChild) return null;
    const width = slides.firstElementChild.getBoundingClientRect().width;
    const gap = Number.parseFloat(getComputedStyle(slides).columnGap) || 0;
    return { slides, width, gap, total: slides.children.length };
  }

  function getSlideIndex(dialog) {
    const metrics = getSlideMetrics(dialog);
    if (!metrics) return 0;
    const step = metrics.width + metrics.gap;
    return Math.min(Math.max(Math.round(metrics.slides.scrollLeft / step), 0), metrics.total - 1);
  }

  function updateDialog(dialog) {
    const metrics = getSlideMetrics(dialog);
    if (!metrics) return;
    const index = getSlideIndex(dialog);
    const counter = dialog.querySelector('[data-proyectos-counter]');
    const prev = dialog.querySelector('[data-proyecto-prev]');
    const next = dialog.querySelector('[data-proyecto-next]');

    if (counter) counter.textContent = `Diapositiva ${index + 1} de ${metrics.total}`;
    if (prev) prev.disabled = index === 0;
    if (next) next.disabled = index === metrics.total - 1;
  }

  function goToSlide(dialog, index) {
    const metrics = getSlideMetrics(dialog);
    if (!metrics) return;
    const target = Math.min(Math.max(index, 0), metrics.total - 1);
    metrics.slides.scrollTo({
      left: (metrics.width + metrics.gap) * target,
      behavior: 'auto'
    });
    updateDialog(dialog);
  }

  function canScrollVertically(element, delta) {
    return element.scrollHeight > element.clientHeight + 1
      && (delta < 0 ? element.scrollTop > 0 : element.scrollTop + element.clientHeight < element.scrollHeight - 1);
  }

  items.forEach((item) => {
    item.addEventListener('focusin', () => setActive(item));
  });

  dialogs.forEach((dialog) => {
    const slides = dialog.querySelector('[data-proyectos-slides]');
    const prev = dialog.querySelector('[data-proyecto-prev]');
    const next = dialog.querySelector('[data-proyecto-next]');
    const close = dialog.querySelector('[data-proyectos-close]');
    let wheelAmount = 0;
    let wheelTimeout;
    let wheelLockedUntil = 0;
    let targetIndex = null;
    let scrollTimeout;

    function navigate(direction) {
      const metrics = getSlideMetrics(dialog);
      if (!metrics) return;
      const current = targetIndex === null ? getSlideIndex(dialog) : targetIndex;
      targetIndex = Math.min(Math.max(current + direction, 0), metrics.total - 1);
      goToSlide(dialog, targetIndex);
    }

    if (slides) {
      slides.addEventListener('scroll', () => {
        updateDialog(dialog);
        window.clearTimeout(scrollTimeout);
        scrollTimeout = window.setTimeout(() => { targetIndex = null; }, 200);
      }, { passive: true });
      slides.addEventListener('pointerdown', () => { targetIndex = null; });
    }

    dialog.addEventListener('wheel', (event) => {
      if (event.ctrlKey) return;
      if (event.deltaY === 0 || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        targetIndex = null;
        return;
      }
      if (canScrollVertically(dialog, event.deltaY)) return;

      event.preventDefault();
      if (performance.now() < wheelLockedUntil) return;

      const factor = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1;
      const delta = event.deltaY * factor;
      if (wheelAmount && Math.sign(wheelAmount) !== Math.sign(delta)) wheelAmount = 0;
      wheelAmount += delta;
      window.clearTimeout(wheelTimeout);
      wheelTimeout = window.setTimeout(() => { wheelAmount = 0; }, 180);

      if (Math.abs(wheelAmount) >= 40) {
        navigate(Math.sign(wheelAmount));
        wheelAmount = 0;
        wheelLockedUntil = performance.now() + 400;
      }
    }, { passive: false });

    dialog.addEventListener('keydown', (event) => {
      const tag = event.target.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigate(1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigate(-1);
      }
    });

    if (prev) prev.addEventListener('click', () => navigate(-1));
    if (next) next.addEventListener('click', () => navigate(1));
    if (close) close.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => {
      window.clearTimeout(wheelTimeout);
      window.clearTimeout(scrollTimeout);
      wheelAmount = 0;
      wheelLockedUntil = 0;
      targetIndex = null;
      document.body.classList.remove('sj-no-scroll');
      activeDialog = null;
      if (activeTrigger) activeTrigger.focus();
      activeTrigger = null;
    });
  });

  document.querySelectorAll('[data-proyectos-open]').forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.getAttribute('data-open'));
      if (!dialog || !dialog.showModal) return;
      activeTrigger = button;
      activeDialog = dialog;
      dialog.showModal();
      updateDialog(dialog);
      document.body.classList.add('sj-no-scroll');
      const close = dialog.querySelector('[data-proyectos-close]');
      if (close) close.focus();
    });
  });

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateByScroll();
      updateRail();
      updateParallax();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (activeDialog) updateDialog(activeDialog);
    updateByScroll();
    updateRail();
    updateParallax();
  });

  const revealTargets = Array.from(document.querySelectorAll('[data-sj-reveal]'));
  if (revealTargets.length) {
    if (reducedMotion.matches || !('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
      revealTargets.forEach((el) => revealObserver.observe(el));
    }
  }

  updateByScroll();
  updateRail();
  updateParallax();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateParallax);
  }
  window.addEventListener('load', updateParallax);
})();
