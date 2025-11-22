<?php

if (!defined('ABSPATH')) {
    exit;
}

class Fifi_REST_API {

    private static $instance = null;

    public static function get_instance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    private function __construct() {
        add_action('rest_api_init', array($this, 'register_routes'));
    }

    public function register_routes() {
        register_rest_route('fifi/v1', '/pages/(?P<id>\d+)/content', array(
            'methods'             => 'GET',
            'callback'            => array($this, 'get_page_content'),
            'permission_callback' => array($this, 'check_permission'),
            'args'                => array(
                'id' => array(
                    'validate_callback' => function($param) {
                        return is_numeric($param);
                    }
                )
            )
        ));

        register_rest_route('fifi/v1', '/pages/(?P<id>\d+)/content', array(
            'methods'             => 'POST',
            'callback'            => array($this, 'save_page_content'),
            'permission_callback' => array($this, 'check_permission'),
            'args'                => array(
                'id' => array(
                    'validate_callback' => function($param) {
                        return is_numeric($param);
                    }
                ),
                'content' => array(
                    'required' => true,
                    'type'     => 'object'
                )
            )
        ));

        register_rest_route('fifi/v1', '/templates', array(
            'methods'             => 'GET',
            'callback'            => array($this, 'get_templates'),
            'permission_callback' => array($this, 'check_permission')
        ));
    }

    public function check_permission() {
        return current_user_can('edit_posts');
    }

    public function get_page_content($request) {
        $post_id = $request['id'];
        $content = get_post_meta($post_id, '_fifi_page_content', true);

        if (empty($content)) {
            $content = array('components' => array());
        }

        return rest_ensure_response(array(
            'success' => true,
            'content' => $content
        ));
    }

    public function save_page_content($request) {
        $post_id = $request['id'];
        $content = $request['content'];

        $result = update_post_meta($post_id, '_fifi_page_content', $content);

        return rest_ensure_response(array(
            'success' => true,
            'message' => __('Content saved successfully', 'fifi-builder')
        ));
    }

    public function get_templates() {
        $templates = array(
            array(
                'id'       => 'blank',
                'name'     => __('Blank Page', 'fifi-builder'),
                'content'  => array('components' => array())
            ),
            array(
                'id'       => 'hero-section',
                'name'     => __('Hero Section', 'fifi-builder'),
                'content'  => array(
                    'components' => array(
                        array(
                            'id'   => 'hero-1',
                            'type' => 'hero',
                            'props' => array(
                                'title'    => 'Welcome to Your Page',
                                'subtitle' => 'Build amazing pages with Fifi',
                                'buttonText' => 'Get Started'
                            )
                        )
                    )
                )
            )
        );

        return rest_ensure_response($templates);
    }
}
