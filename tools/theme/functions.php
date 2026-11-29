<?php
/**
 * Chalet Les Plumes theme.
 *
 * - Page templates (front-page.php, page-<slug>.php) are generated from the static design by tools/build_wp_theme.py.
 * - Events are a post type ("Events" in wp-admin). They are passed to the front end as window.EVENTS,
 *   which assets/js/site.js renders (cards, memories, event page).
 * - Contact and aanvraag forms post to admin-ajax "clp_form": mailed to the site admin e-mail and saved under "Berichten".
 * - On first activation the theme creates the pages, sets the home page and imports the events from events-seed.json.
 */

if (!defined('ABSPATH')) exit;

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
});

/* ---------- Front-end assets ---------- */

add_action('wp_enqueue_scripts', function () {
    $dir = get_template_directory();
    $uri = get_template_directory_uri();
    $ver = fn($f) => (string) filemtime("$dir/$f");

    // The design ships its own styles: drop the block editor front-end CSS.
    foreach (['wp-block-library', 'wp-block-library-theme', 'global-styles', 'classic-theme-styles'] as $h) {
        wp_dequeue_style($h);
    }

    wp_enqueue_style('clp-fonts', 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300&family=Inter:wght@300&display=swap', [], null);
    $site_deps = [];
    $css_deps = ['clp-fonts'];
    if (is_page(['contact', 'voor-bedrijven'])) {
        $fp = 'https://cdnjs.cloudflare.com/ajax/libs/flatpickr/4.6.13/';
        wp_enqueue_style('flatpickr', $fp . 'flatpickr.min.css', [], null);
        wp_enqueue_script('flatpickr', $fp . 'flatpickr.min.js', [], null, true);
        wp_enqueue_script('flatpickr-nl', $fp . 'l10n/nl.min.js', ['flatpickr'], null, true);
        $site_deps[] = 'flatpickr-nl';
        $css_deps[] = 'flatpickr';
    }
    wp_enqueue_style('clp-site', "$uri/assets/css/site.css", $css_deps, $ver('assets/css/site.css'));
    wp_add_inline_style('clp-site', '.admin-bar .bar{top:32px}@media (max-width:782px){.admin-bar .bar{top:46px}}');

    wp_enqueue_script('clp-data', "$uri/assets/js/data.js", [], $ver('assets/js/data.js'), true);
    wp_add_inline_script('clp-data', 'window.EVENTS = ' . wp_json_encode(clp_events_for_js()) . ';');
    wp_enqueue_script('clp-site', "$uri/assets/js/site.js", array_merge(['clp-data'], $site_deps), $ver('assets/js/site.js'), true);
    wp_enqueue_script('clp-forms', "$uri/forms.js", ['clp-site'], $ver('forms.js'), true);
    wp_localize_script('clp-forms', 'CLP_FORM', ['url' => admin_url('admin-ajax.php')]);
}, 20);

// No emoji scripts: the design does not use them.
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');

/* ---------- Events post type ---------- */

function clp_event_fields() {
    return [
        'status' => ['Status', 'select', ['upcoming' => 'Binnenkort', 'past' => 'Afgelopen'], ''],
        'dates'  => ['Datum', 'text', null, 'Zoals het op de site moet staan, bv. "21 – 23 juni 2027".'],
        'type'   => ['Soort', 'text', null, 'Retreat, Workshop, Teamoffsite, ...'],
        'spots'  => ['Plaatsen', 'text', null, 'Bv. "Max. 14 deelnemers".'],
        'price'  => ['Prijs', 'text', null, 'Bv. "€ 450 p.p." of "Op aanvraag".'],
        'short'  => ['Korte tekst', 'textarea', null, 'Staat op de kaartjes en bovenaan de eventpagina.'],
        'intro'  => ['Intro', 'textarea', null, 'Eerste alinea onder "Over dit event". De rest komt uit het grote tekstveld hierboven.'],
        'image'  => ['Hoofdfoto', 'text', null, 'Link naar een foto (Media > kopieer URL), of een pad zoals assets/retreat1.jpg.'],
        'photos' => ['Sfeerfoto\'s', 'textarea', null, 'Eén foto-link per regel.'],
        'program'=> ['Programma (optioneel)', 'textarea', null, 'JSON, bv. [{"day":"Dag 1","items":[["09:00","Yoga"]]}]. Leeg laten = geen programma.'],
    ];
}

function clp_register_types() {
    register_post_type('clp_event', [
        'labels' => [
            'name' => 'Events', 'singular_name' => 'Event', 'add_new' => 'Nieuw event', 'add_new_item' => 'Nieuw event',
            'edit_item' => 'Event bewerken', 'all_items' => 'Alle events', 'menu_name' => 'Events',
        ],
        'public' => false, 'show_ui' => true, 'show_in_menu' => true, 'menu_position' => 5,
        'menu_icon' => 'dashicons-calendar-alt', 'supports' => ['title', 'editor', 'page-attributes'],
        'show_in_rest' => false,
    ]);
    register_post_type('clp_message', [
        'labels' => ['name' => 'Berichten', 'singular_name' => 'Bericht', 'all_items' => 'Alle berichten', 'edit_item' => 'Bericht'],
        'public' => false, 'show_ui' => true, 'menu_position' => 6, 'menu_icon' => 'dashicons-email-alt',
        'supports' => ['title', 'editor'], 'capabilities' => ['create_posts' => 'do_not_allow'], 'map_meta_cap' => true,
        'show_in_rest' => false,
    ]);
}
add_action('init', 'clp_register_types');

add_action('add_meta_boxes', function () {
    add_meta_box('clp_event_meta', 'Eventgegevens', 'clp_event_metabox', 'clp_event', 'normal', 'high');
});

function clp_event_metabox($post) {
    wp_nonce_field('clp_event_save', 'clp_event_nonce');
    echo '<p>De titel hierboven is de naam van het event. Het grote tekstveld is de uitleg op de eventpagina (één alinea per witregel). "Volgorde" rechts bepaalt de volgorde op de site.</p><table class="form-table">';
    foreach (clp_event_fields() as $key => [$label, $type, $options, $help]) {
        $val = get_post_meta($post->ID, "clp_$key", true);
        echo '<tr><th><label for="clp_' . esc_attr($key) . '">' . esc_html($label) . '</label></th><td>';
        if ($type === 'select') {
            echo '<select name="clp_' . esc_attr($key) . '" id="clp_' . esc_attr($key) . '">';
            foreach ($options as $k => $l) echo '<option value="' . esc_attr($k) . '"' . selected($val, $k, false) . '>' . esc_html($l) . '</option>';
            echo '</select>';
        } elseif ($type === 'textarea') {
            echo '<textarea class="large-text" rows="3" name="clp_' . esc_attr($key) . '" id="clp_' . esc_attr($key) . '">' . esc_textarea($val) . '</textarea>';
        } else {
            echo '<input class="regular-text" type="text" name="clp_' . esc_attr($key) . '" id="clp_' . esc_attr($key) . '" value="' . esc_attr($val) . '">';
        }
        if ($help) echo '<p class="description">' . esc_html($help) . '</p>';
        echo '</td></tr>';
    }
    echo '</table>';
}

add_action('save_post_clp_event', function ($post_id) {
    if (!isset($_POST['clp_event_nonce']) || !wp_verify_nonce($_POST['clp_event_nonce'], 'clp_event_save')) return;
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
    if (!current_user_can('edit_post', $post_id)) return;
    foreach (clp_event_fields() as $key => [, $type]) {
        if (!isset($_POST["clp_$key"])) continue;
        $raw = wp_unslash($_POST["clp_$key"]);
        $val = $type === 'textarea' ? sanitize_textarea_field($raw) : sanitize_text_field($raw);
        update_post_meta($post_id, "clp_$key", $val);
    }
});

function clp_asset_url($path) {
    $path = trim((string) $path);
    if ($path === '') return '';
    if (preg_match('#^(https?:)?//#', $path) || str_starts_with($path, '/')) return $path;
    return get_template_directory_uri() . '/' . ltrim($path, '/');
}

/** Events in the shape assets/js/site.js expects. */
function clp_events_for_js() {
    $posts = get_posts(['post_type' => 'clp_event', 'post_status' => 'publish', 'numberposts' => -1, 'orderby' => ['menu_order' => 'ASC', 'date' => 'ASC']]);
    $out = [];
    foreach ($posts as $p) {
        $m = fn($k) => (string) get_post_meta($p->ID, "clp_$k", true);
        $text = wp_strip_all_tags(preg_replace(['#</p>#i', '#<br\s*/?>#i'], ["\n\n", "\n"], $p->post_content));
        $body = array_values(array_filter(array_map('trim', preg_split("/\n\s*\n/", $text))));
        $photos = array_values(array_filter(array_map('clp_asset_url', preg_split('/\r?\n/', $m('photos')))));
        $program = json_decode($m('program'), true);
        $out[] = [
            'slug' => $p->post_name, 'status' => $m('status') ?: 'upcoming', 'title' => get_the_title($p),
            'dates' => $m('dates'), 'short' => $m('short'), 'image' => clp_asset_url($m('image')),
            'photos' => $photos ?: [clp_asset_url($m('image'))], 'type' => $m('type'), 'spots' => $m('spots'),
            'price' => $m('price'), 'host' => null, 'intro' => $m('intro'), 'body' => $body,
            'program' => is_array($program) ? $program : [],
        ];
    }
    return $out;
}

/* ---------- Forms ---------- */

function clp_form_handler() {
    if (!empty($_POST['website_hp'])) wp_send_json_success(); // bot
    $fields = json_decode(wp_unslash($_POST['fields'] ?? '[]'), true);
    if (!is_array($fields) || !$fields) wp_send_json_error(null, 400);
    $lines = [];
    $reply = '';
    $name = '';
    foreach (array_slice($fields, 0, 20) as $f) {
        $label = sanitize_text_field($f['label'] ?? '');
        $value = sanitize_textarea_field($f['value'] ?? '');
        if ($value === '') continue;
        if (is_email($value)) $reply = $value;
        if (strtolower($label) === 'naam') $name = $value;
        $lines[] = "$label: $value";
    }
    if (!$lines) wp_send_json_error(null, 400);
    $page = sanitize_text_field(wp_unslash($_POST['page'] ?? ''));
    $body = implode("\n", $lines) . "\n\nVerstuurd via " . home_url($page);
    $subject = 'Nieuw bericht via de website' . ($name ? " van $name" : '');

    wp_insert_post(['post_type' => 'clp_message', 'post_status' => 'private', 'post_title' => $subject, 'post_content' => $body]);
    $headers = $reply ? ["Reply-To: $reply"] : [];
    wp_mail(get_option('admin_email'), $subject, $body, $headers);
    wp_send_json_success();
}
add_action('wp_ajax_clp_form', 'clp_form_handler');
add_action('wp_ajax_nopriv_clp_form', 'clp_form_handler');

/* ---------- First activation: pages, home page, events ---------- */

add_action('after_switch_theme', function () {
    clp_register_types();

    $pages = [
        'home' => 'Home', 'voor-bedrijven' => 'Voor bedrijven', 'particulieren' => 'Particulieren', 'het-huis' => 'Het huis',
        'events' => 'Events', 'event' => 'Event', 'contact' => 'Contact', 'privacy' => 'Privacybeleid',
    ];
    $ids = [];
    foreach ($pages as $slug => $title) {
        $existing = get_page_by_path($slug);
        $ids[$slug] = $existing ? $existing->ID : wp_insert_post([
            'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $title, 'post_name' => $slug, 'post_content' => '',
        ]);
    }
    update_option('show_on_front', 'page');
    update_option('page_on_front', $ids['home']);
    update_option('wp_page_for_privacy_policy', $ids['privacy']);
    if (in_array(get_option('blogname'), ['', 'ID318573_Wordpress'], true)) update_option('blogname', 'Chalet Les Plumes');

    if (!get_posts(['post_type' => 'clp_event', 'post_status' => 'any', 'numberposts' => 1])) {
        $seed = json_decode((string) file_get_contents(get_template_directory() . '/events-seed.json'), true) ?: [];
        foreach ($seed as $i => $e) {
            $id = wp_insert_post([
                'post_type' => 'clp_event', 'post_status' => 'publish', 'post_title' => $e['title'], 'post_name' => $e['slug'],
                'menu_order' => $i, 'post_content' => implode("\n\n", $e['body'] ?? []),
            ]);
            foreach (['status', 'dates', 'type', 'spots', 'price', 'short', 'intro', 'image'] as $k) update_post_meta($id, "clp_$k", $e[$k] ?? '');
            update_post_meta($id, 'clp_photos', implode("\n", $e['photos'] ?? []));
            update_post_meta($id, 'clp_program', empty($e['program']) ? '' : wp_json_encode($e['program']));
        }
    }
    flush_rewrite_rules();
});
