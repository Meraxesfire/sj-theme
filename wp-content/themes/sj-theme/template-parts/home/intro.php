<?php
defined('ABSPATH') || exit;

$sj_video = SJ_THEME_DIR . '/assets/video/hero-sjproline.mp4';
$sj_poster = SJ_THEME_DIR . '/assets/img/hero-sjproline-poster.webp';
?>
<section class="sj-intro" data-intro aria-labelledby="home-title">
    <div class="sj-intro__stage">
        <div class="sj-intro__under">
            <?php if (file_exists($sj_video)) : ?>
                <video
                    class="sj-intro__video"
                    data-intro-video
                    muted
                    loop
                    playsinline
                    preload="none"
                    <?php if (file_exists($sj_poster)) : ?>
                        poster="<?php echo esc_url(SJ_THEME_URI . '/assets/img/hero-sjproline-poster.webp'); ?>"
                    <?php endif; ?>
                    aria-hidden="true"
                    tabindex="-1"
                >
                    <source src="<?php echo esc_url(SJ_THEME_URI . '/assets/video/hero-sjproline.mp4'); ?>" type="video/mp4">
                </video>
            <?php endif; ?>

            <h1 id="home-title" class="sj-intro__title">
                <img
                    class="sj-intro__title-logo"
                    src="<?php echo esc_url(SJ_THEME_URI . '/assets/img/logo-sjproline-dark.png'); ?>"
                    alt="<?php esc_attr_e('SJProline', 'sj-theme'); ?>"
                    width="1920"
                    height="583"
                >
                <span class="sj-intro__title-text">
                    <span class="sj-intro__title-foreground">
                        <?php esc_html_e('La', 'sj-theme'); ?>
                        <span class="sj-intro__title-outline"><?php esc_html_e('línea', 'sj-theme'); ?></span>
                        <br>
                        <?php esc_html_e('que te', 'sj-theme'); ?>
                        <span class="sj-intro__title-highlight">
                            <?php esc_html_e('conecta', 'sj-theme'); ?>
                            <br>
                            <?php esc_html_e('con tus clientes', 'sj-theme'); ?>
                        </span>
                    </span>
                </span>
            </h1>
        </div>

        <div class="sj-intro__curtain sj-intro__curtain--left" data-intro-curtain="left" aria-hidden="true"></div>
        <div class="sj-intro__curtain sj-intro__curtain--right" data-intro-curtain="right" aria-hidden="true"></div>

        <svg
            class="sj-intro__logo"
            viewBox="0 0 622.25397 651.95245"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
        >
            <g transform="translate(-5.6568542,-700.03571)">
                <g class="sj-intro__logo-half" data-intro-half="right">
                    <path fill="#ececec" d="m 214.54252,1220.2804 0.004,-38.705 34.29034,-0.039 c 32.05864,-0.037 34.91311,-0.2517 43.85924,-3.3049 21.93872,-7.4874 39.71146,-25.4083 46.24484,-46.6304 2.7873,-9.0538 2.91415,-13.1576 3.24202,-104.8819 0.32984,-92.27763 0.43549,-95.64699 3.16964,-101.08806 1.55564,-3.09577 5.58259,-7.70964 8.94878,-10.25305 l 6.12035,-4.62437 h 28.88143 28.88144 l -0.0209,109.95508 c -0.0227,119.2057 0.20254,115.2957 -8.00305,138.9465 -7.43562,21.4315 -20.24226,40.9897 -37.69599,57.569 -21.38042,20.3093 -47.79464,33.7772 -75.90242,38.7006 -5.05582,0.8855 -25.57959,1.9365 -45.60839,2.3354 l -36.416,0.7253 z"/>
                    <path fill="#2a7fff" d="m 486.7793,735.39062 -20.09961,20.31641 -0.0449,187.42188 c -0.0246,105.77709 -0.61116,192.05899 -1.34375,197.63669 -3.1281,23.8162 -14.12392,51.9776 -29.04883,74.3965 -24.22912,36.395 -84.84536,77.2601 -119.06836,79.6309 l -9.94922,0.6894 -22.79883,0.416 -117.19726,1.3907 -20.31446,19.5468 29.35742,-0.1035 c 16.21636,-0.057 55.72867,-0.1784 85.68164,-0.3066 35.80411,-0.1533 47.78537,-0.2279 54.41993,-0.9629 5.49146,-0.6083 7.36718,-0.7969 7.36718,-0.7969 27.45153,-3.3946 49.56468,-15.5877 80.00586,-37.4785 12.8718,-9.2563 33.87384,-31.7781 42.34375,-43.0488 21.61026,-28.7562 36.25949,-66.531 38.12891,-98.3223 0.43451,-7.3893 1.18857,-100.5534 1.67578,-207.03124 z"/>
                </g>
                <g class="sj-intro__logo-half" data-intro-half="left" transform="translate(0.146495,0.19921)">
                    <path fill="#ececec" d="m 214.70144,1039.8005 c 0.14903,-98.88261 0.39083,-109.61052 2.71731,-120.56169 5.40738,-25.45344 13.5166,-42.83318 29.03379,-62.22539 14.32906,-17.90739 28.98981,-29.98173 48.72858,-40.13201 26.51068,-13.6326 41.59554,-16.42581 88.7419,-16.43202 l 34.29468,-0.005 v 38.18377 38.18377 l -32.17336,0.0504 c -40.28758,0.0631 -45.95166,1.16576 -62.84057,12.23378 -14.82843,9.71768 -24.59503,23.18845 -29.98625,41.35909 -1.99583,6.72678 -2.27904,19.34169 -2.27904,101.5152 0,101.3273 0.13382,99.4037 -7.49212,107.699 -6.91915,7.5264 -12.12924,8.6068 -41.66835,8.6405 l -27.24016,0.031 z"/>
                    <path fill="#2a7fff" d="m 486.61133,735.19141 -80.94531,0.82226 c -74.70309,0.75899 -82.16104,1.05158 -94.3379,3.72071 -40.33708,8.84173 -75.66832,27.64371 -102.59179,54.59179 -15.23627,15.25019 -22.37098,24.26365 -31.95508,40.37305 -15.88563,26.70133 -25.89558,57.35885 -27.4375,84.03516 -0.44958,7.77815 -1.20943,100.53232 -1.6875,206.12112 l -0.86719,191.4257 20.07617,-19.3164 0.0606,-175.5156 c 0.0335,-96.7147 0.61351,-186.02756 1.28906,-198.47264 1.09423,-20.15792 1.76693,-24.25648 6.15625,-37.55859 6.4456,-19.53379 13.28317,-33.73774 23.96289,-49.78125 9.64194,-14.48453 29.0115,-34.65577 44.19141,-46.01953 20.15479,-15.08799 55.91119,-29.71902 80.02149,-32.74219 6.73926,-0.84504 40.29084,-1.48242 77.98046,-1.48242 H 466.625 Z"/>
                </g>
            </g>
        </svg>

        <p class="sj-intro__hint" data-intro-hint aria-hidden="true">
            <?php esc_html_e('Desliza para abrir', 'sj-theme'); ?>
        </p>
    </div>
</section>
