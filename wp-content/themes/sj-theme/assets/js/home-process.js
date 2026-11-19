(function () {
    'use strict';

    const section = document.querySelector('.sj-process');
    const track = section && section.querySelector('.sj-process__track');
    const route = section && section.querySelector('.sj-process__route');
    const base = section && section.querySelector('.sj-process__route-base');
    const progressLine = section && section.querySelector('.sj-process__route-progress');
    const dot = section && section.querySelector('.sj-process__route-dot');
    const halo = section && section.querySelector('.sj-process__route-halo');
    const bridge = section && section.querySelector('.sj-process__bridge');
    const bridgeLine = bridge && bridge.querySelector('.sj-process__bridge-line');
    const steps = section ? Array.from(section.querySelectorAll('.sj-process__item')) : [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!section || !track || !route || !base || !progressLine || !dot || !halo || !bridge || !bridgeLine || steps.length < 2) {
        return;
    }

    let length = 0;
    let scheduled = false;

    function drawRoute() {
        const bounds = track.getBoundingClientRect();
        const points = steps.map(function (step) {
            const rect = step.getBoundingClientRect();
            const nodeLeft = parseFloat(window.getComputedStyle(step, '::before').left);
            return { x: rect.left - bounds.left + nodeLeft + 4.5, y: rect.top - bounds.top };
        });
        const commands = [`M ${points[0].x} ${points[0].y}`];

        points.slice(1).forEach(function (point, index) {
            const previous = points[index];

            if (Math.abs(point.y - previous.y) > 1 && Math.abs(point.x - previous.x) > 1) {
                const turn = Math.max(previous.x, bounds.width - 5);
                const approach = point.y - 12;
                commands.push(`L ${turn} ${previous.y}`, `L ${turn} ${approach}`, `L ${point.x} ${approach}`, `L ${point.x} ${point.y}`);
            } else {
                commands.push(`L ${point.x} ${point.y}`);
            }
        });
        const lastStep = steps[steps.length - 1].getBoundingClientRect();
        commands.push(`L ${points[points.length - 1].x} ${lastStep.bottom - bounds.top}`);

        const path = commands.join(' ');
        route.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
        base.setAttribute('d', path);
        progressLine.setAttribute('d', path);
        length = progressLine.getTotalLength();
        progressLine.style.strokeDasharray = String(length);
        updateProgress();
    }

    function updateProgress() {
        if (reducedMotion.matches) {
            scheduled = false;
            return;
        }

        const first = steps[0].getBoundingClientRect();
        const last = steps[steps.length - 1].getBoundingClientRect();
        const viewport = window.innerHeight;
        const distance = Math.max(1, last.bottom - first.top);
        const progress = Math.max(0, Math.min(1, (viewport * 0.55 - first.top) / distance));
        const position = progressLine.getPointAtLength(length * progress);
        const bridgeBounds = bridge.getBoundingClientRect();
        const bridgeProgress = Math.max(0, Math.min(1, (viewport * 0.55 - bridgeBounds.top) / bridgeBounds.height));
        const vertical = Math.min(1, bridgeProgress / 0.65);
        const horizontal = Math.max(0, (bridgeProgress - 0.65) / 0.35);
        const bridgeLineBounds = bridgeLine.getBoundingClientRect();

        bridge.style.setProperty('--sj-bridge-progress', String(bridgeProgress));
        bridge.style.setProperty('--sj-bridge-vertical', String(vertical));
        bridge.style.setProperty('--sj-bridge-horizontal', String(horizontal));
        if (bridgeProgress > 0) {
            position.x += bridgeLineBounds.width * horizontal;
            position.y += bridgeLineBounds.height * vertical;
        }

        progressLine.style.strokeDashoffset = String(length * (1 - progress));
        [dot, halo].forEach(function (circle) {
            circle.setAttribute('cx', String(position.x));
            circle.setAttribute('cy', String(position.y));
        });
        const dotY = track.getBoundingClientRect().top + position.y;
        steps.forEach(function (step) {
            step.classList.toggle('is-crossed', dotY >= step.getBoundingClientRect().bottom - 0.5);
        });
        scheduled = false;
    }

    function requestUpdate() {
        if (!scheduled && !reducedMotion.matches) {
            scheduled = true;
            window.requestAnimationFrame(updateProgress);
        }
    }

    function syncMotion() {
        section.classList.toggle('sj-process--routed', !reducedMotion.matches);

        if (!reducedMotion.matches) {
            drawRoute();
        } else {
            steps.forEach(function (step) {
                step.classList.remove('is-crossed');
            });
        }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', syncMotion);
    if (typeof reducedMotion.addEventListener === 'function') {
        reducedMotion.addEventListener('change', syncMotion);
    }
    if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(function () {
            if (!reducedMotion.matches) {
                drawRoute();
            }
        }).observe(track);
    }

    syncMotion();
})();
