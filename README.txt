bzBunny 3.0.0-alpha.21

Run: open index.html in Chrome/Edge, or host the folder on GitHub Pages.
FLAT LAYOUT: all images and sounds sit in the same folder as index.html (no assets folder).

Changes from alpha.20:
- Dashboard and personal roadmap: a more prominent route track with a hopping Bunny, red finish flag, and glowing carrot treasure.
- Set the real learning pace to 15 words/day (one-time migration for an existing active route).
- Study feedback uses rotating Bunny dialogue; removed the oversized full-width correctness strip and kept Continue close to the answer. Wrong-answer sound plays once; Continue uses the normal click sound.
- Vocabulary display settings are grouped under one “Chế độ hiển thị” control; grid card sizes are Small, Medium, and Large.
- Bunny Reader is unchanged.

Changes from alpha.16:
- Flat layout: every file (images, mp3, avatars) is in the same folder as index.html, matching the way files are uploaded to GitHub. Fixes missing images/sounds caused by paths pointing to a non-existent assets folder.
- Service worker no longer fails to install if a single file is missing.

Changes from alpha.15:
- Fill-in-with-hint (Vietnamese -> English): multi-word answers (e.g. "feng shui vase") are handled. The hint now shows word boundaries ("fe··   sh··   va··"); answers are accepted with spaces, hyphens, extra spaces or no spaces.
- Roadmap: a large animated carrot next to the carrot goal.
- Home: the 40 new Vietnamese/English quotes replace all previous daily quotes.

Changes from alpha.14 (stability fix):
- Cloud login/sync: data coming from the cloud (or old local data) is now normalised before use, and the theme/font/colours are re-applied immediately, so the screen no longer breaks after logging in again.
- A device that only holds the 3 built-in sample words can no longer overwrite your cloud data.
- Sound: one shared Web Audio engine, unlocked on the first tap and resumed automatically after tab switches/reloads (fallback to normal audio).
- Service worker: new cache name, pages are fetched bypassing the HTTP cache, media Range requests are answered correctly, failed assets no longer return index.html, no forced reload on the very first install.

Changes from alpha.13:
- Sound effects restored/routed to packaged MP3 assets, including card-open sound; added a test button in Settings.
- Removed the duplicate carrot target panel. The existing roadmap goal now displays the target in carrots with a note that it represents the same vocabulary goal; progress remains based on words.
- Increased carrot/stat icon size.
- Color palette selection is compact and collapsible, without removing any of the 50 options.

This is an alpha build. Back up data before replacing the previous version.


Current version: bzBunny 3.0.0-alpha.21

Deployment note alpha.18: upload the contents of this folder to the existing GitHub Pages repository root, keeping all media files beside index.html.
