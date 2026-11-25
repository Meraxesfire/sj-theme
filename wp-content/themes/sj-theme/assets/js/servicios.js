(function () {
  'use strict';

  const cardsRoot = document.querySelector('[data-servicios-cards]');
  const dialog = document.querySelector('[data-servicio-dialog]');

  if (!cardsRoot || !dialog) {
    return;
  }

  const cards = Array.from(cardsRoot.querySelectorAll('[data-servicio-card]'));
  const dialogTitle = dialog.querySelector('[data-servicio-dialog-title]');
  const dialogText = dialog.querySelector('[data-servicio-dialog-text]');
  const dialogList = dialog.querySelector('[data-servicio-dialog-list]');
  const dialogClose = dialog.querySelector('[data-servicio-dialog-close]');
  const rail = document.querySelector('.sj-servicios__rail-progress');
  const railLinks = Array.from(document.querySelectorAll('[data-rail-link]'));
  const railNodes = Array.from(document.querySelectorAll('[data-rail-node]'));
  const map = document.querySelector('[data-servicios-map]');
  const mapLinks = map ? Array.from(map.querySelectorAll('[data-servicios-map-link]')) : [];
  const mapStations = Array.from(document.querySelectorAll('[data-servicios-station]'));
  let opener = null;
  let ticking = false;

  if (!cards.length) {
    return;
  }

  cardsRoot.classList.add('has-cards');

  function setMapState(activeLink) {
    const phase = activeLink ? activeLink.getAttribute('data-servicios-phase') : '';

    mapLinks.forEach(function (link) {
      link.classList.toggle('is-active', link === activeLink);
    });

    mapStations.forEach(function (station) {
      station.classList.toggle('is-active', station.getAttribute('data-servicios-station') === phase);
    });
  }

  if (map) {
    map.addEventListener('focusin', function (event) {
      const link = event.target.closest('[data-servicios-map-link]');

      if (link) {
        setMapState(link);
      }
    });

    map.addEventListener('focusout', function (event) {
      if (!map.contains(event.relatedTarget)) {
        setMapState(null);
      }
    });

    map.addEventListener('pointerover', function (event) {
      const link = event.target.closest('[data-servicios-map-link]');

      if (link) {
        setMapState(link);
      }
    });

    map.addEventListener('pointerleave', function () {
      setMapState(null);
    });
  }

  function setSelected(card) {
    cards.forEach(function (item) {
      item.classList.toggle('is-selected', item === card);
    });
  }

  function fillList(items) {
    while (dialogList.firstChild) {
      dialogList.removeChild(dialogList.firstChild);
    }

    items.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item.textContent.trim();
      dialogList.appendChild(li);
    });
  }

  function openDialog(card) {
    const title = card.querySelector('.sj-servicio-card__title');
    const text = card.querySelector('.sj-servicio-card__text');
    const items = Array.from(card.querySelectorAll('.sj-servicio-card__list li'));

    if (dialogTitle) {
      dialogTitle.textContent = title ? title.textContent.trim() : '';
    }

    if (dialogText) {
      dialogText.textContent = text ? text.textContent.trim() : '';
    }

    if (dialogList) {
      fillList(items);
    }

    opener = card.querySelector('[data-service-more]');
    setSelected(card);
    dialog.showModal();

    if (dialogClose) {
      dialogClose.focus();
    }
  }

  function selectFromHash() {
    const id = window.location.hash.replace('#', '');
    const card = cards.find(function (item) {
      return item.id === id;
    });

    if (card) {
      setSelected(card);
    }
  }

  cardsRoot.addEventListener('click', function (event) {
    const trigger = event.target.closest('[data-service-more]');

    if (!trigger) {
      return;
    }

    const card = trigger.closest('[data-servicio-card]');

    if (!card) {
      return;
    }

    event.preventDefault();
    openDialog(card);
  });

  if (dialogClose) {
    dialogClose.addEventListener('click', function () {
      dialog.close();
    });
  }

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', function () {
    if (opener) {
      opener.focus();
    }
  });

  window.addEventListener('hashchange', selectFromHash);
  selectFromHash();

  function railFraction(node) {
    const raw = getComputedStyle(node).getPropertyValue('--sj-rail-node').trim();
    return Math.max(0, Math.min(1, parseFloat(raw) / 100 || 0));
  }

  function railAnchors() {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    return railLinks.map(function (link) {
      const href = link.getAttribute('href');
      const section = document.querySelector(href);
      const node = railNodes.find(function (item) {
        return item.getAttribute('data-rail-node') === href;
      });

      if (!section || !node) {
        return null;
      }

      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      const top = Math.max(0, section.offsetTop - margin);

      return {
        href: href,
        top: Math.min(top, maxScroll),
        fraction: railFraction(node)
      };
    }).filter(Boolean);
  }

  function updateRail() {
    const anchors = railAnchors();

    if (!rail || !anchors.length) {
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

    const marker = window.innerHeight * 0.42;
    let activeHref = anchors[0].href;

    anchors.forEach(function (anchor) {
      if (anchor.top <= y + marker) {
        activeHref = anchor.href;
      }
    });

    railLinks.forEach(function (link) {
      const active = link.getAttribute('href') === activeHref;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    railNodes.forEach(function (node) {
      node.classList.toggle('is-active', node.getAttribute('data-rail-node') === activeHref);
    });
  }

  function requestUpdate() {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(function () {
      updateRail();
      ticking = false;
    });
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  updateRail();
})();
