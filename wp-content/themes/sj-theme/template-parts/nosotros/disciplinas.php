<?php
defined('ABSPATH') || exit;
?>
<section class="sj-section sj-nosotros__disciplinas" id="disciplinas" aria-labelledby="sj-nosotros-disciplinas-title">
    <div class="sj-container">
        <div class="sj-nosotros__services-panel">
            <div class="sj-nosotros__services-graphic" aria-hidden="true" focusable="false">
                <svg viewBox="0 0 420 260" preserveAspectRatio="none">
                    <path class="sj-nosotros__services-trace sj-nosotros__services-trace--a" pathLength="1" d="M-10 226 C 92 206 118 78 242 92 S 364 196 430 16" />
                    <path class="sj-nosotros__services-trace sj-nosotros__services-trace--b" pathLength="1" d="M22 18 C 118 122 224 34 398 222" />
                    <path class="sj-nosotros__services-trace sj-nosotros__services-trace--c" pathLength="1" d="M48 248 L 372 38" />
                </svg>
            </div>

            <div class="sj-nosotros__services-copy">
                <p class="sj-eyebrow"><?php esc_html_e('Servicios', 'sj-theme'); ?></p>
                <h2 id="sj-nosotros-disciplinas-title"><?php esc_html_e('Estrategia, forma y técnica.', 'sj-theme'); ?></h2>
                <p class="sj-nosotros__services-lede"><?php esc_html_e('Del encuadre inicial a lo que se ve, se mide y se sostiene.', 'sj-theme'); ?></p>
            </div>

            <a class="sj-nosotros__services-cta" href="<?php echo esc_url(home_url('/servicios/')); ?>">
                <span class="sj-nosotros__services-cta-copy">
                    <span class="sj-nosotros__services-cta-kicker"><?php esc_html_e('Explora el detalle', 'sj-theme'); ?></span>
                    <span class="sj-nosotros__services-cta-title"><?php esc_html_e('Ver servicios', 'sj-theme'); ?></span>
                </span>
                <span class="sj-nosotros__services-cta-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="M6 18 18 6M9 6h9v9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
            </a>
        </div>
    </div>
</section>
