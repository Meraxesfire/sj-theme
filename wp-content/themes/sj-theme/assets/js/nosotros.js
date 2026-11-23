(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function clamp(value) {
    return Math.max(0, Math.min(1, value));
  }

  const rail = document.querySelector('.sj-nosotros__rail-progress');
  const railLinks = Array.from(document.querySelectorAll('.sj-nosotros__rail-nav a'));
  const railNodes = Array.from(document.querySelectorAll('.sj-nosotros__rail-node'));
  const railSections = ['#enfoque', '#mision', '#disciplinas', '#proceso'];

  function railFraction(node) {
    const raw = getComputedStyle(node).getPropertyValue('--sj-rail-node').trim();
    return clamp(parseFloat(raw) / 100 || 0);
  }

  function updateRail() {
    if (!rail || reducedMotion.matches || !railNodes.length) {
      return;
    }

    const anchorNodes = railSections.map(function (href) {
      const section = document.querySelector(href);
      const node = railNodes.find(function (item) {
        return item.getAttribute('data-rail-node') === href;
      });

      if (!section || !node) {
        return null;
      }

      return { top: section.offsetTop, fraction: railFraction(node) };
    }).filter(Boolean);
    const anchors = [{ top: 0, fraction: 0 }].concat(anchorNodes);

    if (!anchors.length) {
      return;
    }

    const y = window.scrollY;
    const last = anchors[anchors.length - 1];
    let progress = anchors[0].fraction;

    for (let index = 0; index < anchors.length - 1; index += 1) {
      const current = anchors[index];
      const next = anchors[index + 1];

      if (y >= current.top && y < next.top) {
        const span = next.top - current.top;
        const local = span > 0 ? (y - current.top) / span : 1;
        progress = current.fraction + (next.fraction - current.fraction) * local;
        break;
      }
    }

    if (y >= last.top) {
      progress = last.fraction;
    }

    rail.style.setProperty('--sj-scroll', progress.toFixed(4));
  }

  window.addEventListener('scroll', updateRail, { passive: true });
  window.addEventListener('resize', updateRail);
  updateRail();

  function setActiveRailLink(href) {
    railLinks.forEach(function (link) {
      const active = link.getAttribute('href') === href;
      link.classList.toggle('is-active', active);

      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    railNodes.forEach(function (node) {
      node.classList.toggle('is-active', Boolean(href) && node.getAttribute('data-rail-node') === href);
    });
  }

  function updateActiveRail() {
    if (!railLinks.length) {
      return;
    }

    const marker = window.innerHeight * 0.42;
    let activeHref = null;

    railLinks.forEach(function (link) {
      const target = document.querySelector(link.getAttribute('href'));

      if (!target) {
        return;
      }

      const rect = target.getBoundingClientRect();

      if (rect.top <= marker && rect.bottom > marker) {
        activeHref = link.getAttribute('href');
      }
    });

    setActiveRailLink(activeHref);
  }

  window.addEventListener('scroll', updateActiveRail, { passive: true });
  window.addEventListener('resize', updateActiveRail);
  updateActiveRail();

  const steps = Array.from(document.querySelectorAll('.sj-nosotros__step'));

  if (steps.length >= 2 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        steps.forEach(function (step) {
          step.classList.remove('is-active');
        });
        entry.target.classList.add('is-active');
      });
    }, { rootMargin: '-35% 0px -45% 0px' });

    steps.forEach(function (step) {
      observer.observe(step);
    });
  } else if (steps.length) {
    steps[0].classList.add('is-active');
  }

  const revealTargets = [
    { selector: '.sj-nosotros__stats', threshold: 0 },
    { selector: '.sj-nosotros__services-panel', threshold: 0.2 },
  ];

  revealTargets.forEach(function (config) {
    const target = document.querySelector(config.selector);

    if (!target) {
      return;
    }

    if (reducedMotion.matches || !('IntersectionObserver' in window)) {
      target.classList.add('is-visible');
      return;
    }

    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: config.threshold });

    revealObserver.observe(target);
  });

  const servicesPanel = document.querySelector('.sj-nosotros__services-panel');
  const servicesCta = servicesPanel ? servicesPanel.querySelector('.sj-nosotros__services-cta') : null;

  if (servicesPanel && servicesCta) {
    servicesCta.addEventListener('mouseenter', function () {
      servicesPanel.classList.add('is-cta-hover');
    });

    servicesCta.addEventListener('mouseleave', function () {
      servicesPanel.classList.remove('is-cta-hover');
    });

    servicesCta.addEventListener('focusin', function () {
      servicesPanel.classList.add('is-cta-hover');
    });

    servicesCta.addEventListener('focusout', function () {
      servicesPanel.classList.remove('is-cta-hover');
    });
  }

  const lead = document.querySelector('[data-sj-lead]');

  if (lead && !reducedMotion.matches) {
    const sticky = lead.querySelector('.sj-nosotros__lead-sticky');
    const container = lead.querySelector('.sj-container');
    const keywords = Array.from(lead.querySelectorAll('.sj-nosotros__kw'));
    const rules = Array.from(lead.querySelectorAll('.sj-nosotros__lead-rule'));
    let leadTicking = false;

    function updateLead() {
      const total = lead.offsetHeight - window.innerHeight;
      const progress = total > 0 ? -lead.getBoundingClientRect().top / (total * 0.82) : 0;
      lead.style.setProperty('--sj-lead-progress', clamp(progress).toFixed(4));
      leadTicking = false;
    }

    function measureLead() {
      lead.classList.remove('sj-lead--ready');
      lead.style.setProperty('--sj-lead-progress', '0');

      const stickyRect = sticky.getBoundingClientRect();
      const paddingLeft = parseFloat(window.getComputedStyle(container).paddingLeft) || 0;
      const contentLeft = container.getBoundingClientRect().left + paddingLeft;
      const sizes = keywords.map(function (keyword) {
        return keyword.getBoundingClientRect();
      });
      const gap = Math.max(12, Math.min(36, window.innerHeight * 0.03));
      const totalHeight = sizes.reduce(function (sum, rect) {
        return sum + rect.height;
      }, 0) + gap * (sizes.length - 1);
      const stackTop = (window.innerHeight - totalHeight) / 2;
      lead.style.setProperty('--sj-logo-y', (stackTop + totalHeight / 2).toFixed(2) + 'px');
      const ruleWidth = sizes.reduce(function (width, rect) {
        return Math.max(width, rect.width);
      }, 0);
      let cursor = stackTop;

      rules.forEach(function (rule, index) {
        rule.style.setProperty('--sj-rule-x', (contentLeft - stickyRect.left).toFixed(2) + 'px');
        rule.style.setProperty('--sj-rule-width', ruleWidth.toFixed(2) + 'px');
        rule.style.setProperty('--sj-rule-y', (index === 0 ? stackTop - gap / 2 : stackTop + totalHeight + gap / 2).toFixed(2) + 'px');
      });

      keywords.forEach(function (keyword, index) {
        const rect = sizes[index];
        const targetTop = cursor;
        keyword.style.setProperty('--sj-kw-x', (contentLeft - rect.left).toFixed(2) + 'px');
        keyword.style.setProperty('--sj-kw-y', (targetTop - (rect.top - stickyRect.top)).toFixed(2) + 'px');
        cursor += rect.height + gap;
      });

      lead.classList.add('sj-lead--ready');
      updateLead();
    }

    window.addEventListener('scroll', function () {
      if (leadTicking) {
        return;
      }

      leadTicking = true;
      window.requestAnimationFrame(updateLead);
    }, { passive: true });

    window.addEventListener('resize', measureLead);

    if (sticky && container && keywords.length) {
      measureLead();

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(measureLead);
      }
    } else {
      lead.classList.add('sj-lead--ready');
    }
  }

  const morph = document.querySelector('.sj-nosotros__morph');
  const missionGrid = morph ? morph.closest('.sj-nosotros__mission-grid') : null;
  const noise = document.querySelector('[data-liquid-noise]');
  const displacement = document.querySelector('[data-liquid-map]');

  if (morph) {
    const waterDuration = 2800;
    const revealDelay = 1000;
    let locked = false;
    let liquidActive = false;
    let liquidFrame = 0;
    let liquidScale = 0;
    let liquidFrom = 0;
    let liquidTo = 0;
    let liquidStart = 0;
    let revealTimer = 0;
    let liquidX = 0.5;
    let liquidY = 0.5;

    function renderLiquid(now) {
      if (reducedMotion.matches || !noise || !displacement) {
        liquidFrame = 0;
        return;
      }

      const duration = liquidActive ? waterDuration : 420;
      const progress = clamp((now - liquidStart) / duration);
      const eased = 1 - (1 - progress) ** 3;
      liquidScale = liquidFrom + (liquidTo - liquidFrom) * eased;
      const wobbleX = Math.sin(now / 230) * 0.0035;
      const wobbleY = Math.cos(now / 290) * 0.0045;

      noise.setAttribute('baseFrequency', (0.009 + liquidX * 0.014 + wobbleX).toFixed(4) + ' ' + (0.014 + liquidY * 0.016 + wobbleY).toFixed(4));
      displacement.setAttribute('scale', liquidScale.toFixed(1));

      if (liquidActive || liquidScale > 0.1) {
        liquidFrame = window.requestAnimationFrame(renderLiquid);
        return;
      }

      noise.setAttribute('baseFrequency', '0.012 0.02');
      displacement.setAttribute('scale', '0');
      liquidFrame = 0;
    }

    function setLiquid(active) {
      liquidActive = active;
      liquidFrom = liquidScale;
      liquidTo = active ? 28 : 0;
      liquidStart = performance.now();

      if (!reducedMotion.matches && noise && displacement && !liquidFrame) {
        liquidFrame = window.requestAnimationFrame(renderLiquid);
      }
    }

    function dismissHint() {
      morph.classList.add('has-interacted');
    }

    function revealText() {
      morph.classList.add('is-revealed');
      morph.setAttribute('aria-expanded', 'true');

      if (missionGrid) {
        missionGrid.classList.add('is-revealed');
      }
    }

    function setOpen(open) {
      window.clearTimeout(revealTimer);
      morph.classList.toggle('is-open', open);
      setLiquid(open);

      if (open && !reducedMotion.matches) {
        morph.classList.remove('is-revealed');
        morph.setAttribute('aria-expanded', 'false');

        if (missionGrid) {
          missionGrid.classList.remove('is-revealed');
        }

        revealTimer = window.setTimeout(revealText, revealDelay);
        return;
      }

      morph.classList.toggle('is-revealed', open);
      morph.setAttribute('aria-expanded', String(open));

      if (missionGrid) {
        missionGrid.classList.toggle('is-revealed', open);
      }
    }

    morph.addEventListener('mouseenter', function () {
      dismissHint();

      if (!locked) {
        setOpen(true);
      }
    });

    morph.addEventListener('mouseleave', function () {
      if (!locked) {
        setOpen(false);
      }
    });

    morph.addEventListener('focus', function () {
      dismissHint();

      if (!locked) {
        setOpen(true);
      }
    });

    morph.addEventListener('blur', function () {
      if (!locked) {
        setOpen(false);
      }
    });

    morph.addEventListener('click', function () {
      dismissHint();
      locked = !locked;
      setOpen(locked);
    });

    morph.addEventListener('pointermove', function (event) {
      const rect = morph.getBoundingClientRect();
      liquidX = clamp((event.clientX - rect.left) / rect.width);
      liquidY = clamp((event.clientY - rect.top) / rect.height);
    });
  }
})();
