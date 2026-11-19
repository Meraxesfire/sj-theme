(function () {
    'use strict';

    const intro = document.querySelector('[data-intro]');

    if (!intro) {
        return;
    }

    const stage = intro.querySelector('.sj-intro__stage');
    const header = document.querySelector('.sj-header');
    const leftCurtain = intro.querySelector('[data-intro-curtain="left"]');
    const rightCurtain = intro.querySelector('[data-intro-curtain="right"]');
    const leftHalf = intro.querySelector('[data-intro-half="left"]');
    const rightHalf = intro.querySelector('[data-intro-half="right"]');
    const logo = intro.querySelector('.sj-intro__logo');
    const hint = intro.querySelector('[data-intro-hint]');
    const video = intro.querySelector('[data-intro-video]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!stage || !leftCurtain || !rightCurtain || !leftHalf || !rightHalf || !logo || !hint) {
        return;
    }

    const logoViewBoxWidth = 622.25397;
    let ticking = false;

    intro.classList.add('sj-intro--active');

    function playVideo() {
        if (!(video instanceof HTMLVideoElement)) {
            return;
        }

        if (reducedMotion.matches) {
            video.pause();
            return;
        }

        const playback = video.play();

        if (playback) {
            playback.catch(function () {});
        }
    }

    let videoStarted = false;

    function startVideo() {
        if (videoStarted) {
            return;
        }

        videoStarted = true;
        playVideo();
    }

    window.addEventListener('scroll', startVideo, { once: true, passive: true });
    window.addEventListener('wheel', startVideo, { once: true, passive: true });
    window.addEventListener('touchstart', startVideo, { once: true, passive: true });

    if (typeof reducedMotion.addEventListener === 'function') {
        reducedMotion.addEventListener('change', playVideo);
    }

    function clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }

    function smooth(value) {
        const t = clamp(value, 0, 1);

        return t * t * (3 - 2 * t);
    }

    function update() {
        const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        const maxScroll = Math.max(1, intro.offsetHeight - viewportHeight);
        const progress = clamp(-intro.getBoundingClientRect().top / maxScroll, 0, 1);
        const logoPhase = smooth(progress / 0.38);
        const curtainPhase = smooth((progress - 0.38) / 0.62);
        const distance = window.innerWidth / 2 + 30;
        const panelOffset = distance * curtainPhase;
        const logoWidth = Math.min(window.innerWidth * 0.5, 350);
        const svgScale = logoWidth / logoViewBoxWidth;
        const preSplit = 180 * logoPhase;
        const travel = panelOffset / svgScale;
        const stageRect = stage.getBoundingClientRect();
        const stageTop = stageRect.top;
        const viewportBottom = viewportHeight + (window.visualViewport ? window.visualViewport.offsetTop : 0);
        const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
        const availableHeight = Math.max(1, viewportHeight - headerBottom);
        const logoCenter = headerBottom + availableHeight / 2;

        leftCurtain.style.transform = `translate3d(${-panelOffset}px, 0, 0)`;
        rightCurtain.style.transform = `translate3d(${panelOffset}px, 0, 0)`;
        leftHalf.setAttribute('transform', `translate(${0.146495 - preSplit - travel}, 0.19921)`);
        rightHalf.setAttribute('transform', `translate(${preSplit + travel}, 0)`);
        logo.style.top = `${logoCenter - stageTop}px`;
        hint.style.setProperty('--sj-intro-hint-overflow', `${Math.max(0, stageRect.bottom - viewportBottom)}px`);
        hint.style.opacity = String(Math.max(0, 1 - progress * 8));

        ticking = false;
    }

    function requestUpdate() {
        if (ticking) {
            return;
        }

        ticking = true;
        window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', requestUpdate);
        window.visualViewport.addEventListener('scroll', requestUpdate);
    }

    requestUpdate();
})();
