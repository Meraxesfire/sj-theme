    <?php
defined('ABSPATH') || exit;

get_header();

get_template_part('template-parts/home/intro');
get_template_part('template-parts/home/services');
get_template_part('template-parts/home/process');
get_template_part('template-parts/home/proof');
get_template_part('template-parts/home/cta');

get_footer();
