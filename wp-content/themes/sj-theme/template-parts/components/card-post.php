<?php
defined('ABSPATH') || exit;

$sj_heading_level = isset($args['heading_level']) ? (int) $args['heading_level'] : 2;
$sj_heading_tag = in_array($sj_heading_level, [2, 3, 4], true) ? 'h' . $sj_heading_level : 'h2';
$sj_permalink = get_permalink();
$sj_title = get_the_title();
?>
<article <?php post_class('sj-post-card'); ?>>
    <a class="sj-post-card__media" href="<?php echo esc_url($sj_permalink); ?>" tabindex="-1" aria-hidden="true">
        <?php if (has_post_thumbnail()) : ?>
            <?php the_post_thumbnail('sj-card', ['loading' => 'lazy']); ?>
        <?php else : ?>
            <span class="sj-post-card__media-fallback" aria-hidden="true">
                <span class="sj-post-card__media-mark">SJ</span>
            </span>
        <?php endif; ?>
    </a>

    <div class="sj-post-card__body">
        <div class="sj-meta sj-post-card__meta">
            <?php sj_posted_on(); ?>
            <?php sj_entry_meta(); ?>
        </div>

        <<?php echo tag_escape($sj_heading_tag); ?> class="sj-post-card__title">
            <a class="sj-post-card__title-link" href="<?php echo esc_url($sj_permalink); ?>"><?php echo esc_html($sj_title); ?></a>
        </<?php echo tag_escape($sj_heading_tag); ?>>

        <p class="sj-post-card__excerpt">
            <?php echo esc_html(wp_trim_words(get_the_excerpt(), 30)); ?>
        </p>

        <a class="sj-card__cta sj-post-card__cta" href="<?php echo esc_url($sj_permalink); ?>">
            <span><?php esc_html_e('Leer entrada', 'sj-theme'); ?></span>
            <svg class="sj-post-card__cta-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path d="M5 12h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </a>
    </div>
</article>
