(function () {
    'use strict';

    const area = document.querySelector('.sj-home-cta__monogram-area');
    const motion = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');

    if (!area) {
        return;
    }

    function reset() {
        area.classList.remove('is-magnetic');
        ['--sj-magnet-x', '--sj-magnet-y', '--sj-magnet-rotate-x', '--sj-magnet-rotate-y'].forEach(function (property) {
            area.style.removeProperty(property);
        });
    }

    area.addEventListener('pointermove', function (event) {
        if (!motion.matches || event.pointerType === 'touch') {
            return;
        }

        const bounds = area.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));

        area.style.setProperty('--sj-magnet-x', `${x * 24}px`);
        area.style.setProperty('--sj-magnet-y', `${y * 24}px`);
        area.style.setProperty('--sj-magnet-rotate-x', `${y * 18}deg`);
        area.style.setProperty('--sj-magnet-rotate-y', `${x * 18}deg`);
        area.classList.add('is-magnetic');
    });

    area.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);
}());
