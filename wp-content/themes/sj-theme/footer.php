<?php
defined('ABSPATH') || exit;
?>
</main>
<footer class="sj-footer">
    <div class="sj-footer__inner">
        <a class="sj-footer__brand" href="<?php echo esc_url(home_url('/')); ?>" rel="home">
            <img
                src="<?php echo esc_url(SJ_THEME_URI . '/assets/img/logo-sjproline-dark.png'); ?>"
                alt="<?php echo esc_attr(get_bloginfo('name')); ?>"
                width="132"
                height="40"
                loading="lazy"
            >
        </a>

        <nav aria-label="<?php esc_attr_e('Navegación del pie', 'sj-theme'); ?>">
            <?php sj_footer_menu(); ?>
        </nav>

        <p class="sj-footer__legal">
            <?php
            printf(
                /* translators: %s: current year. */
                esc_html__('© %s SJProline. Todos los derechos reservados.', 'sj-theme'),
                sprintf(
                    '<span data-footer-year data-timezone="%s">%s</span>',
                    esc_attr(wp_timezone_string()),
                    esc_html(wp_date('Y'))
                )
            );
            ?>
        </p>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
