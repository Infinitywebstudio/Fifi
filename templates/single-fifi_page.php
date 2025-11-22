<?php
/**
 * Template for displaying Fifi pages on the frontend
 */

get_header();

while (have_posts()) : the_post();
    $page_content = get_post_meta(get_the_ID(), '_fifi_page_content', true);

    if (empty($page_content)) {
        $page_content = array('components' => array());
    }
    ?>

    <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
        <header class="entry-header">
            <?php the_title('<h1 class="entry-title">', '</h1>'); ?>
        </header>

        <div class="entry-content">
            <div class="fifi-page-content" data-fifi-content='<?php echo esc_attr(json_encode($page_content)); ?>'></div>
        </div>
    </article>

    <?php
endwhile;

get_footer();
