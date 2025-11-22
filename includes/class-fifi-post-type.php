<?php

if (!defined('ABSPATH')) {
    exit;
}

class Fifi_Post_Type {

    private static $instance = null;

    public static function get_instance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    private function __construct() {
        add_action('init', array($this, 'register_post_type'));
        add_filter('use_block_editor_for_post_type', array($this, 'disable_gutenberg'), 10, 2);
    }

    public function register_post_type() {
        $labels = array(
            'name'               => __('Fifi Pages', 'fifi-builder'),
            'singular_name'      => __('Fifi Page', 'fifi-builder'),
            'add_new'            => __('Add New', 'fifi-builder'),
            'add_new_item'       => __('Add New Page', 'fifi-builder'),
            'edit_item'          => __('Edit Page', 'fifi-builder'),
            'new_item'           => __('New Page', 'fifi-builder'),
            'view_item'          => __('View Page', 'fifi-builder'),
            'search_items'       => __('Search Pages', 'fifi-builder'),
            'not_found'          => __('No pages found', 'fifi-builder'),
            'not_found_in_trash' => __('No pages found in trash', 'fifi-builder'),
            'menu_name'          => __('Fifi Builder', 'fifi-builder')
        );

        $args = array(
            'labels'              => $labels,
            'public'              => true,
            'has_archive'         => true,
            'publicly_queryable'  => true,
            'show_ui'             => true,
            'show_in_menu'        => true,
            'show_in_rest'        => true,
            'rest_base'           => 'fifi-pages',
            'menu_position'       => 5,
            'menu_icon'           => 'dashicons-layout',
            'supports'            => array('title', 'custom-fields'),
            'capability_type'     => 'post',
            'rewrite'             => array('slug' => 'fifi-page')
        );

        register_post_type('fifi_page', $args);
    }

    public function disable_gutenberg($use_block_editor, $post_type) {
        if ($post_type === 'fifi_page') {
            return false;
        }
        return $use_block_editor;
    }
}
