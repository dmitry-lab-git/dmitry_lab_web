# Dmitry Lab — Public Portal

Public portal for **Dmitry Lab**, structured around a modular layout, path-based navigation, eight core directions, and separate pages or standalone resources.

## Site Structure

```text
dmitry_lab_web/
├── index.html              # Public portal entry page (about, principles, 8 directions)
├── direction.html          # Direction view & Ledger evolution (UVR-000..UVR-057)
├── css/
│   ├── tokens.css          # Design tokens, colors, typography, and base reset
│   ├── layout.css          # Container, sticky header, grids, responsive breakpoints, footer
│   └── components.css      # Dropdown menus, hero, panels, direction cards
├── js/
│   ├── nav.js              # Dropdown open/close, outside click, and Escape handling
│   ├── direction.js        # Renders direction data and Ledger evolution stages
│   └── projects.js         # Renders project items on the separate projects page
├── data/
│   ├── directions.json     # Direction metadata, topics, links, and Ledger stages
│   ├── projects.json       # Selected project entries for pages/projects.html
│   └── resources.json      # Standalone web resources and repositories
└── pages/
    ├── direction.html      # Subdirectory direction page template
    ├── home-os.html        # Conceptual overview of Home OS
    ├── projects.html       # Separate projects page
    ├── repair.html         # Separate Repair domain page
    └── resources.html      # Standalone resources directory
Conventions
- Modular files kept compact and easy to maintain (under 200 lines per file).
- Separate pages (pages/*.html) and external resources are kept out of the main portal hub to avoid clutter.
- Digital Systems (direction.html?slug=digital-systems) documents the evolution of Ledger across UVR-000..UVR-057.
- MD
wc -l "$REPO_DIR/README.md" "$REPO_DIR"/.html "$REPO_DIR"/pages/.html "$REPO_DIR"/css/.css "$REPO_DIR"/js/.js "$REPO_DIR"/data/*.json
if [ ! -d "$REPO_DIR/.git" ]; then
git init -b main
fi
if git remote get-url origin >/dev/null 2>&1; then
git remote set-url origin "$REMOTE_URL"
else
git remote add origin "$REMOTE_URL"
fi
git add -A
git status -s
git commit -m "feat: scaffold dmitry_lab_web portal, digital systems ledger view, and README"
git push -u origin main
