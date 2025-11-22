<?php
/**
 * Plugin Name: Fifi Page Builder
 * Plugin URI: https://github.com/Infinitywebstudio/Fifi
 * Description: Un page builder moderne pour WordPress avec React
 * Version: 1.0.0
 * Author: Infinity Web Studio
 * Text Domain: fifi-builder
 * Domain Path: /languages
 */

if (!defined('ABSPATH')) {
    exit;
}

define('FIFI_VERSION', '1.0.0');
define('FIFI_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('FIFI_PLUGIN_URL', plugin_dir_url(__FILE__));

class Fifi_Page_Builder {

    private static $instance = null;

    public static function get_instance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    private function __construct() {
        $this->load_dependencies();
        $this->init_hooks();
    }

    private function load_dependencies() {
        require_once FIFI_PLUGIN_DIR . 'includes/class-fifi-post-type.php';
        require_once FIFI_PLUGIN_DIR . 'includes/class-fifi-rest-api.php';
        require_once FIFI_PLUGIN_DIR . 'includes/class-fifi-assets.php';
    }

    private function init_hooks() {
        add_action('plugins_loaded', array($this, 'init'));
        register_activation_hook(__FILE__, array($this, 'activate'));
        register_deactivation_hook(__FILE__, array($this, 'deactivate'));
    }

    public function init() {
        // Initialize components
        Fifi_Post_Type::get_instance();
        Fifi_REST_API::get_instance();
        Fifi_Assets::get_instance();

        // Load text domain
        load_plugin_textdomain('fifi-builder', false, dirname(plugin_basename(__FILE__)) . '/languages');
    }

    public function activate() {
        // Flush rewrite rules
        flush_rewrite_rules();
    }

    public function deactivate() {
        flush_rewrite_rules();
    }
}

// Initialize the plugin
Fifi_Page_Builder::get_instance();
