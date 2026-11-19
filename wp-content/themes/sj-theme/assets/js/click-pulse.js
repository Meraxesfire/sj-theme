(function () {
    'use strict';

    const motion = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');

    document.addEventListener('click', function (event) {
        if (!motion.matches || event.button !== 0 || event.detail === 0 || !(event.target instanceof Element) || (event.pointerType && event.pointerType !== 'mouse')) {
            return;
        }

        const pulse = document.createElement('span');
        pulse.className = 'sj-click-pulse';
        pulse.setAttribute('aria-hidden', 'true');
        pulse.style.left = `${event.clientX}px`;
        pulse.style.top = `${event.clientY}px`;
        const dialog = event.target.closest('dialog:modal');
        (dialog || document.body).appendChild(pulse);
        pulse.addEventListener('animationend', function () {
            pulse.remove();
        }, { once: true });
        window.setTimeout(function () {
            pulse.remove();
        }, 700);
    });

    motion.addEventListener('change', function () {
        if (!motion.matches) {
            document.querySelectorAll('.sj-click-pulse').forEach(function (pulse) {
                pulse.remove();
            });
        }
    });
}());
