# PS4 JB HOST 13.52 — Dashboard + PS4HEN source bundle

This package combines the editable dashboard with the supplied PS4HEN source archive.

## Structure
- `index.html` — customizable dashboard.
- `assets/` — dashboard styles, scripts, and background image.
- `ps4hen/` — supplied PS4HEN project files, preserved in their original folder layout.
- `user-files/` — user-managed notes/files.
- `docs/` — project notes.

## Navigation
Open the dashboard first. The Exploit and GoldHEN sections link to `ps4hen/index.html`, the original PS4HEN landing page. The original landing page and run page remain in the same directory so their relative paths and same-folder navigation remain intact.

## Source status
The supplied PS4HEN README claims support for firmware 13.52, 14.00, and 14.02 and identifies GoldHEN v2.4b18.14. This package has not been tested on a physical PS4. Firmware support claims in the upstream README are not a guarantee of success on a particular console.

## Important preservation note
Files under `ps4hen/` were extracted from the supplied ZIP without editing their contents. Keep the PS4HEN run page and its scripts/assets together. If you modify upstream files, review the upstream license and rebuild its cache manifest as its own instructions require.

## Running / hosting
The upstream project includes `ps4hen/serve.sh` and its own README. Follow the supplied project's instructions for serving that directory. For a static web host, publish the complete directory tree without renaming files or flattening `ps4hen/`.

## Dashboard controls
Dashboard navigation, language toggle, settings, notes, file-name list, and settings export are interface features. The dashboard does not execute arbitrary files selected in its local file picker.
