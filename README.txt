bzBunny 3.0 alpha.16

Run: open index.html in Chrome/Edge, or host the folder on GitHub Pages.
Keep the assets folder beside index.html; it contains avatars and sound files.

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
