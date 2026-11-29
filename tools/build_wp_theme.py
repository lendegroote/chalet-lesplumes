#!/usr/bin/env python3
"""Build the WordPress theme "chalet-lesplumes" from the static preview site.

The static site (index.html, voor-bedrijven.html, ... + assets/) stays the design source.
This script copies it into wp-theme/chalet-lesplumes/ and:
  - turns each page into a PHP template (front-page.php, page-<slug>.php),
  - rewrites links (contact.html -> /contact/) and asset paths (assets/ -> theme URL),
  - replaces the fake form submit with a real one (forms.js + admin-ajax, see functions.php),
  - removes the static events from data.js (events come from the "Events" post type in WP).
Then it zips the theme to dist/chalet-lesplumes.zip for upload in wp-admin.

Run: python3 tools/build_wp_theme.py
"""
import hashlib, json, re, shutil, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_THEME = ROOT / "tools" / "theme"          # hand-written PHP files (functions.php, header.php, ...)
OUT = ROOT / "wp-theme" / "chalet-lesplumes"
DIST = ROOT / "dist"
THEME_PATH = "/wp-content/themes/chalet-lesplumes/assets/"

# static file -> (template file, WP page slug, data-page value)
PAGES = {
    "index.html": ("front-page.php", "", "home"),
    "voor-bedrijven.html": ("page-voor-bedrijven.php", "voor-bedrijven", "bedrijven"),
    "particulieren.html": ("page-particulieren.php", "particulieren", "particulieren"),
    "het-huis.html": ("page-het-huis.php", "het-huis", "huis"),
    "events.html": ("page-events.php", "events", ""),
    "event.html": ("page-event.php", "event", ""),
    "contact.html": ("page-contact.php", "contact", "contact"),
    "privacy.html": ("page-privacy.php", "privacy", ""),
}


def rewrite_links(s: str) -> str:
    """contact.html?x -> /contact/?x, index.html -> /, keeps #hash and ?query."""
    def rep(m):
        name = m.group(1)
        slug = PAGES[name + ".html"][1]
        return "/" + (slug + "/" if slug else "")
    names = "|".join(re.escape(p[:-5]) for p in PAGES)
    return re.sub(r"\b(" + names + r")\.html", rep, s)


def rewrite_assets(s: str) -> str:
    return re.sub(r'(?<![\w/.-])assets/', THEME_PATH, s)


def php_str(s: str) -> str:
    return "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'"


def make_editable(body: str) -> str:
    """Mark texts and photos as editable on the page itself (edit.js + clp_e()/clp_img() in functions.php).
    Key = element type + hash of the original text, so an edit stays attached to its element across rebuilds."""
    seen = {}

    def key(kind, original):
        k = f"{kind}-{hashlib.md5(original.encode()).hexdigest()[:7]}"
        seen[k] = seen.get(k, 0) + 1
        return k if seen[k] == 1 else f"{k}-{seen[k]}"

    # leaf text blocks: headings, paragraphs, quotes, list items
    def leaf(m):
        tag, attrs, inner = m.group(1), m.group(2) or "", m.group(3)
        if re.search(r"<(h\d|p|ul|ol|li|div|img|form|blockquote)\b", inner) or not inner.strip():
            return m.group(0)
        k = key(tag, inner)
        return f'<{tag}{attrs} data-edit="{k}"><?php clp_e({php_str(k)}, {php_str(inner)}); ?></{tag}>'
    body = re.sub(r"<(h1|h2|h3|p|blockquote|cite|li)(\s[^>]*)?>(.*?)</\1>", leaf, body, flags=re.S)

    # fact rows: <strong>Title</strong><span>Text</span>
    def fact(m):
        tag, inner = m.group(1), m.group(2)
        k = key(tag, inner)
        return f'<{tag} data-edit="{k}"><?php clp_e({php_str(k)}, {php_str(inner)}); ?></{tag}>'
    body = re.sub(r"<(strong|span)>([^<]+)</\1>", fact, body)

    # button labels (the text part only, icons stay)
    def btn(m):
        open_tag, text, rest = m.group(1), m.group(2), m.group(3)
        if not text.strip():
            return m.group(0)
        k = key("btn", text.strip())
        return f'{open_tag}<span data-edit="{k}"><?php clp_e({php_str(k)}, {php_str(text.strip())}); ?></span>{" " if rest else ""}{rest}</a>'
    body = re.sub(r'(<a\b[^>]*class="[^"]*\bbtn\b[^"]*"[^>]*>)([^<]+?)\s*((?:<i[^>]*></i>)?)</a>', btn, body)

    # photos (jpg/png/webp, not the svg ornaments)
    def img(m):
        before, src, after = m.group(1), m.group(2), m.group(3)
        k = key("img", src)
        return f'<img{before}data-edit-img="{k}" src="<?php clp_img({php_str(k)}, {php_str(src)}); ?>"{after}>'
    body = re.sub(r'<img(\s[^>]*?)src="([^"]+\.(?:jpe?g|png|webp))"([^>]*)>', img, body)
    return body


def build():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    # 1. hand-written theme files
    for f in SRC_THEME.iterdir():
        shutil.copy2(f, OUT / f.name)

    # 2. assets (without the raw Airbnb dump)
    shutil.copytree(ROOT / "assets", OUT / "assets", ignore=shutil.ignore_patterns("airbnb", ".DS_Store"))

    # 3. JS: links + asset paths; data.js keeps only SPACES (events come from WP)
    site_js = (ROOT / "assets/js/site.js").read_text()
    (OUT / "assets/js/site.js").write_text(rewrite_assets(rewrite_links(site_js)))
    data_js = (ROOT / "assets/js/data.js").read_text()
    spaces = data_js[data_js.index("/* Spaces of the house"):]
    header = "/* Spaces of the house (Het huis). Events are rendered by WordPress (window.EVENTS, see functions.php). */\n"
    (OUT / "assets/js/data.js").write_text(header + rewrite_assets(spaces))

    # 4. page templates
    for html_name, (tpl, slug, data_page) in PAGES.items():
        html = (ROOT / html_name).read_text()
        body = re.search(r"<body[^>]*>(.*)</body>", html, re.S).group(1)
        # inline scripts run after site.js in WP, so pull them out
        inline = re.findall(r"<script>(.*?)</script>", body, re.S)
        body = re.sub(r"<script[^>]*>.*?</script>\s*", "", body, flags=re.S)
        # real form submit instead of the preview stub
        body = re.sub(r'\s*onsubmit="[^"]*"', ' data-clp-form', body)
        body = make_editable(rewrite_assets(rewrite_links(body)).strip())
        php = ["<?php /* Generated by tools/build_wp_theme.py from %s. Edit the static file, then rebuild. */" % html_name,
               "$GLOBALS['clp_page'] = '%s';" % data_page,
               "get_header(); ?>", body]
        if inline:
            js = rewrite_assets(rewrite_links("\n".join(inline)))
            php.append("<?php add_action('wp_footer', function () { ?><script>%s</script><?php }, 100); ?>" % js)
        php.append("<?php get_footer();")
        (OUT / tpl).write_text("\n".join(php) + "\n")

    # 5. events seed for the first activation
    (OUT / "events-seed.json").write_text((ROOT / "tools/events-seed.json").read_text())

    # 6. zip
    DIST.mkdir(exist_ok=True)
    z = DIST / "chalet-lesplumes.zip"
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
        for f in sorted(OUT.rglob("*")):
            if f.is_file():
                zf.write(f, Path("chalet-lesplumes") / f.relative_to(OUT))
    print(f"Built {OUT} and {z} ({z.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    build()
