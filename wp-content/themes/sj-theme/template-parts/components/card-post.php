<?php
defined('ABSPATH') || exit;

$sj_heading_level = isset($args['heading_level']) ? (int) $args['heading_level'] : 2;
$sj_heading_tag = in_array($sj_heading_level, [2, 3, 4], true) ? 'h' . $sj_heading_level : 'h2';
?>
<article <?php post_class('sj-post-card'); ?>>
    <?php if (has_post_thumbnail()) : ?>
        <div class="sj-post-card__media">
            <?php the_post_thumbnail('sj-card', ['loading' => 'lazy']); ?>
        </div>
    <?php endif; ?>

    <div class="sj-meta">
        <?php sj_posted_on(); ?>
        <?php sj_entry_meta(); ?>
    </div>

    <<?php echo tag_escape($sj_heading_tag); ?> class="sj-post-card__title">
        <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
    </<?php echo tag_escape($sj_heading_tag); ?>>

    <p class="sj-post-card__excerpt">
        <?php echo esc_html(wp_trim_words(get_the_excerpt(), 28)); ?>
    </p>

    <a class="sj-card__cta" href="<?php the_permalink(); ?>">
        <?php esc_html_e('Leer entrada', 'sj-theme'); ?>
    </a>
</article>
