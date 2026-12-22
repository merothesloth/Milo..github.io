# Handoff: where the site stands

Last updated 14 Dec 2026. Everything up to pull request #37 is merged into `main`, and no pull requests are open.

## What's on the site

- **Intro:** a GIF plays, then zooms through the period into the home page.
- **Home page:** four artworks (Clothing Design, Graphic Design, Sculpture, Sketches), the Cohort dropdown, About me, the chrome animations at the bottom left and right, and the Metallic Sigilism view.
- **Detail pages:** a plain black background, a grid of images, and an open-photo view with a title and text.
- **Graphic Design** opens on two folders:
  - **Projects and Zines** is one page you scroll down. Each piece has its title and description on the right, and the piece fills the rest of the screen.
    1. The Sewing zine (2-27), a flipbook with stop-motion page turns and slight pixelation while a page turns.
    2. Smalls (2-29).
    3. Black Sabbath (2-8), a CD case mockup opened flat, with light grain on the plastic edges.
    4. The NHS NYC mini zine (2-34), a 4-page flipbook made from the owner's brochure PDF. Pages: front = left half of the outside, then the inside spread, back = right half of the outside. The white box behind the QR code was turned the brochure's blue.
  - **Posters** shows just the image, centred, with no title or text.
- **About me:** a card built from the owner's PSD layout. It fades in while the rest of the page fades out.

See `README.md` for how each feature works and which settings control it.

## Waiting on the owner

- Titles and descriptions for the other Graphic Design pieces (`2-…` in `DETAIL_INFO`) and every Sculpture piece (`3-…`). They're still the placeholder "Title". The NHS Information Pamphlet (2-34) in Projects and Zines has no description yet.
- Whether the posters should have descriptions at all. Right now Posters shows the image only.
- Whether files 11 and 22 belong in Posters. They were put there provisionally.
- The Resume link address in `ABOUT_ME`. It's empty now, so it shows but can't be clicked. (Contact and Instagram are done.)
- Folder logos and any folder animation. The owner is designing these. Until then each folder uses its first image as its cover.
- Whether the bottom-left animation should move out of the way on phones when About me opens.
- Hover animations for the four home-page artworks (`HOVER_ANIMATIONS`). The owner makes these.
- More Sketches (artwork 4) images, if any. It has one so far: Charcoal Still Life (4-1).

## Possible clean-up (ask first)

- `editor.js` is empty (1 byte) and isn't used by the page.
- `images/error 5` and `images/error6` look like leftover uploads and aren't used.
- `images/art2.pdf` is the Sewing zine's source. The pages were made from it (rendered at 360 dpi, cropped to the trim, 720×1080 `.webp`, plus 120×180 `-pixel` copies).

## Things worth knowing

- Running `tools/make-web-images.py` also rewrites the Black Sabbath copies (`images/thumb/art2-detail8.jpg` and `images/large/art2-detail8.jpg`). Undo those two with `git checkout` before committing.
- The Black Sabbath mockup was generated with a Python script. The script and its source images weren't kept, so a change to the mockup means rebuilding it from the front cover, back and disc images.
- These notes are in the public repo. GitHub Pages also publishes `.md` files as pages, so nothing private belongs in them.
