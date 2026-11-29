<?php
/* Fallback for any page without its own template (e.g. pages Veerle adds later): shows the page content in the privacy-page layout. */
$GLOBALS['clp_page'] = '';
get_header(); ?>
<div data-header data-variant="light"></div>
<main class="legal">
  <div class="wrap">
    <?php while (have_posts()) : the_post(); ?>
      <h1><?php the_title(); ?></h1>
      <div class="legal__body"><?php the_content(); ?></div>
    <?php endwhile; ?>
  </div>
</main>
<div data-footer></div>
<?php get_footer();
