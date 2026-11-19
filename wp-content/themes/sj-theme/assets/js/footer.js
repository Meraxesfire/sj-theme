(function () {
    'use strict';

    const year = document.querySelector('[data-footer-year]');
    if (!year) {
        return;
    }

    function updateYear() {
        const timezone = year.dataset.timezone;
        const offset = /^([+-])(\d{2}):(\d{2})$/.exec(timezone);
        const now = new Date();

        if (offset) {
            const minutes = (Number(offset[2]) * 60 + Number(offset[3])) * (offset[1] === '-' ? -1 : 1);
            year.textContent = String(new Date(now.getTime() + minutes * 60000).getUTCFullYear());
        } else {
            year.textContent = new Intl.DateTimeFormat('en', {
                timeZone: timezone,
                year: 'numeric',
            }).format(now);
        }
    }

    updateYear();
    window.setInterval(updateYear, 60000);
    document.addEventListener('visibilitychange', updateYear);
}());
