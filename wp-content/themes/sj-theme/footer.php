<?php
defined('ABSPATH') || exit;
?>
</main>
<footer class="sj-footer">
    <div class="sj-footer__inner">
        <a class="sj-footer__brand" href="<?php echo esc_url(home_url('/')); ?>" rel="home">
            <?php
            echo sj_media('logo_principal', [
                'alt' => get_bloginfo('name'),
                'width' => 132,
                'height' => 40,
            ]);
            ?>
        </a>

        <nav aria-label="<?php esc_attr_e('Navegación del pie', 'sj-theme'); ?>">
            <?php sj_footer_menu(); ?>
        </nav>

        <div class="sj-footer__social">
            <?php get_template_part('template-parts/components/social-links', null, ['context' => 'footer']); ?>
        </div>

        <p class="sj-footer__tagline"><?php esc_html_e('SJProline · Agencia de marketing digital, branding y diseño web en España.', 'sj-theme'); ?></p>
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
