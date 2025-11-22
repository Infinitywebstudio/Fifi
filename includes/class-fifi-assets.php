<?php

if (!defined('ABSPATH')) {
    exit;
}

class Fifi_Assets {

    private static $instance = null;

    public static function get_instance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    private function __construct() {
        add_action('admin_enqueue_scripts', array($this, 'enqueue_admin_assets'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_assets'));
        add_filter('template_include', array($this, 'load_builder_template'));
    }

    public function enqueue_admin_assets($hook) {
        global $post;

        if (!in_array($hook, array('post.php', 'post-new.php'))) {
            return;
        }

        if (!isset($post) || $post->post_type !== 'fifi_page') {
            return;
        }

        wp_enqueue_script(
            'fifi-builder',
            FIFI_PLUGIN_URL . 'build/index.js',
            array('wp-element'),
            FIFI_VERSION,
            true
        );

        wp_enqueue_style(
            'fifi-builder',
            FIFI_PLUGIN_URL . 'build/index.css',
            array(),
            FIFI_VERSION
        );

        wp_localize_script('fifi-builder', 'fifiBuilder', array(
            'postId'   => $post->ID,
            'apiUrl'   => rest_url('fifi/v1'),
            'nonce'    => wp_create_nonce('wp_rest'),
            'adminUrl' => admin_url()
        ));
    }

    public function enqueue_frontend_assets() {
        if (!is_singular('fifi_page')) {
            return;
        }

        wp_enqueue_style(
            'fifi-frontend',
            FIFI_PLUGIN_URL . 'build/frontend.css',
            array(),
            FIFI_VERSION
        );

        wp_enqueue_script(
            'fifi-frontend',
            FIFI_PLUGIN_URL . 'build/frontend.js',
            array(),
            FIFI_VERSION,
            true
        );
    }

    public function load_builder_template($template) {
        global $post;

        // Load builder template in admin edit screen
        if (is_admin() && isset($post) && $post->post_type === 'fifi_page') {
            $builder_template = FIFI_PLUGIN_DIR . 'templates/builder-template.php';
            if (file_exists($builder_template)) {
                return $builder_template;
            }
        }

        // Load frontend template
        if (is_singular('fifi_page')) {
            $frontend_template = FIFI_PLUGIN_DIR . 'templates/single-fifi_page.php';
            if (file_exists($frontend_template)) {
                return $frontend_template;
            }
        }

        return $template;
    }
}
