<?php
defined('ABSPATH') || exit;

add_filter('wp_mail_from', 'sj_mailhog_from');
add_filter('wp_mail_from_name', 'sj_mailhog_from_name');
add_action('phpmailer_init', 'sj_mailhog_smtp');

function sj_mailhog_from(): string
{
    return 'info@sjproline.com';
}

function sj_mailhog_from_name(): string
{
    return 'SJProline';
}

function sj_mailhog_smtp(&$phpmailer): void
{
    if (wp_get_environment_type() !== 'local') {
        return;
    }

    $phpmailer->isSMTP();
    $phpmailer->setFrom('info@sjproline.com', 'SJProline');
    $phpmailer->Host = 'mailhog';
    $phpmailer->Port = 1025;
    $phpmailer->SMTPAuth = false;
    $phpmailer->SMTPAutoTLS = false;
}
