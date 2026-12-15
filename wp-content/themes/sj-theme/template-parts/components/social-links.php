<?php
defined('ABSPATH') || exit;

$sj_social_context = isset($args['context']) ? sanitize_html_class($args['context']) : 'default';
$sj_social_label = isset($args['label']) ? (string) $args['label'] : __('Síguenos', 'sj-theme');
$sj_social_links = [
    'instagram' => [
        'label' => 'Instagram',
        'url' => 'https://www.instagram.com/sjproline/',
    ],
    'facebook' => [
        'label' => 'Facebook',
        'url' => 'https://www.facebook.com/p/SJ-Proline-100063455951227/',
    ],
];
?>
<nav class="sj-social sj-social--<?php echo esc_attr($sj_social_context); ?>" aria-label="<?php echo esc_attr($sj_social_label); ?>">
    <p class="sj-social__label"><?php echo esc_html($sj_social_label); ?></p>
    <ul class="sj-social__list">
        <?php foreach ($sj_social_links as $sj_social_key => $sj_social_link) : ?>
            <li>
                <a
                    class="sj-social__link"
                    href="<?php echo esc_url($sj_social_link['url']); ?>"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="<?php echo esc_attr(sprintf(__('%1$s de SJProline (se abre en una nueva ventana)', 'sj-theme'), $sj_social_link['label'])); ?>"
                >
                    <?php if ('instagram' === $sj_social_key) : ?>
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
                        </svg>
                    <?php else : ?>
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d="M14 8.5V7c0-.8.2-1.5 1.5-1.5H17V2.1C16.6 2 15.5 2 14.3 2 11.8 2 10 3.5 10 6.3v2.2H7v3.7h3V22h4v-9.8h3.1l.5-3.7H14Z" fill="currentColor" />
                        </svg>
                    <?php endif; ?>
                </a>
            </li>
        <?php endforeach; ?>
    </ul>
</nav>
