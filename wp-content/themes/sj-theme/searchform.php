<?php
defined('ABSPATH') || exit;

$sj_search_id = wp_unique_id('sj-search-field-');
?>
<form role="search" method="get" class="sj-search" action="<?php echo esc_url(home_url('/')); ?>">
    <label class="sj-sr-only" for="<?php echo esc_attr($sj_search_id); ?>">
        <?php esc_html_e('Buscar', 'sj-theme'); ?>
    </label>
    <input
        id="<?php echo esc_attr($sj_search_id); ?>"
        type="search"
        name="s"
        value="<?php echo esc_attr(get_search_query()); ?>"
        placeholder="<?php esc_attr_e('Buscar en el blog', 'sj-theme'); ?>"
        required
    >
    <button class="sj-btn sj-btn--primary" type="submit">
        <?php esc_html_e('Buscar', 'sj-theme'); ?>
    </button>
</form>
