<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo esc_html(get_the_title()); ?> - Fifi Builder</title>
    <?php wp_head(); ?>
</head>
<body>
    <div id="fifi-page-builder-root"></div>
    <?php wp_footer(); ?>
</body>
</html>
