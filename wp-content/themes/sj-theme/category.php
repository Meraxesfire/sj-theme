<?php
defined('ABSPATH') || exit;

get_header();

$sj_blog_categories = get_categories([
    'hide_empty' => true,
    'orderby' => 'name',
    'order' => 'ASC',
]);
$sj_blog_page_url = get_permalink(get_option('page_for_posts'));
if (!is_string($sj_blog_page_url) || $sj_blog_page_url === '') {
    $sj_blog_page_url = home_url('/blog/');
}
$sj_current_category_id = (int) get_queried_object_id();
?>
<div class="sj-container sj-page-header sj-page-header--blog">
    <p class="sj-eyebrow"><?php esc_html_e('Actualidad', 'sj-theme'); ?></p>
    <h1 class="sj-blog-hero__title" aria-label="<?php echo esc_attr__('Lo que mueve tu sector digital.', 'sj-theme'); ?>">
        <?php sj_render_split_title(__('Lo que mueve tu sector digital.', 'sj-theme'), __('sector digital.', 'sj-theme')); ?>
    </h1>
    <?php
    $sj_description = get_the_archive_description();
    if ($sj_description !== '') :
        ?>
        <div class="sj-lead sj-category__description"><?php echo wp_kses_post($sj_description); ?></div>
    <?php else : ?>
        <p class="sj-lead sj-blog__lead"><?php echo esc_html(sprintf(__('Categoría: %s', 'sj-theme'), single_cat_title('', false))); ?></p>
    <?php endif; ?>

    <?php if (!empty($sj_blog_categories)) : ?>
        <nav class="sj-blog-filters" aria-label="<?php echo esc_attr__('Filtrar por categoría', 'sj-theme'); ?>">
            <ul class="sj-blog-filters__list">
                <li class="sj-blog-filters__item">
                    <a class="sj-blog-filters__link" href="<?php echo esc_url($sj_blog_page_url); ?>">
                        <?php esc_html_e('Todas', 'sj-theme'); ?>
                    </a>
                </li>
                <?php foreach ($sj_blog_categories as $sj_blog_category) : ?>
                    <?php $sj_is_current = ((int) $sj_blog_category->term_id === $sj_current_category_id); ?>
                    <li class="sj-blog-filters__item">
                        <a class="sj-blog-filters__link<?php echo $sj_is_current ? ' is-active' : ''; ?>" href="<?php echo esc_url(get_category_link($sj_blog_category->term_id)); ?>"<?php echo $sj_is_current ? ' aria-current="page"' : ''; ?>>
                            <?php echo esc_html($sj_blog_category->name); ?>
                        </a>
                    </li>
                <?php endforeach; ?>
            </ul>
        </nav>
    <?php endif; ?>
</div>

<div class="sj-container sj-section--tight">
    <?php if (have_posts()) : ?>
        <div class="sj-post-list">
            <?php
            while (have_posts()) :
                the_post();
                get_template_part('template-parts/components/card', 'post');
            endwhile;
            ?>
        </div>

        <?php
        the_posts_pagination([
            'class' => 'sj-pagination',
            'mid_size' => 1,
            'prev_text' => esc_html__('Anterior', 'sj-theme'),
            'next_text' => esc_html__('Siguiente', 'sj-theme'),
        ]);
        ?>
    <?php else : ?>
        <p class="sj-lead sj-category__empty"><?php esc_html_e('Todavía no hay entradas en esta categoría.', 'sj-theme'); ?></p>
    <?php endif; ?>
</div>

<?php get_template_part('template-parts/blog/cta'); ?>

<?php
get_footer();
