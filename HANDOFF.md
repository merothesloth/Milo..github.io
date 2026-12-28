# Handoff: where the site stands

Last updated 28 Dec 2026, at the end of chat 2. Everything up to pull request #46 is merged into `main`. The handoff notes for chat 3 are the only open pull request.

## What's on the site

- **Intro:** a GIF plays, then zooms through the period into the home page.
- **Home page:** four artworks (Clothing Design, Graphic Design, Sculpture, Sketches), the Cohort dropdown (was "Collaborators"), About me, the chrome animations at the bottom left and right, and the Metallic Sigilism view.
- **Detail pages:** a plain black background, a grid of images, and an open-photo view with a title and text.
- **Corner animations:** laid out as they look on a full-screen Mac (1440 × 900) and scaled with the screen width (with the height on screens wider than the Mac), so every screen shows the same part of them.
- **Clothing** ends with Denim Bonnet (1-22). **Sketches** has Charcoal Still Life (4-1).
- **Graphic Design** opens on two folders:
  - **Projects and Zines** is one page you scroll down. Each piece has its title and description on the right, and the piece fills the rest of the screen.
    1. The Sewing zine (2-27), a flipbook with stop-motion page turns and slight pixelation while a page turns.
    2. Smalls Jazz Club Promotion (2-29).
    3. Paranoid CD (2-8), a Black Sabbath CD case mockup opened flat, with light grain on the plastic edges.
    4. NHS Information Pamphlet (2-34), a 4-page flipbook made from the owner's brochure PDF. Each zine has its own flipbook (`createZine()` in `script.js`). Pages: front = left half of the outside, then the inside spread, back = right half of the outside. The white box behind the QR code was turned the brochure's blue.
  - **Posters** shows just the image, centred, with no title or text.
- **About me:** a card built from the owner's design (light drawing on a dark grey tint, drawing 10% bigger and nudged left so the spikes don't cover the text). It fades in while the rest of the page fades out. Links: Contact (drops down the email address; clicking the address copies it and "Copied to clipboard" flashes top left in the pixel font), Instagram (linked), Resume (empty).

See `README.md` for how each feature works and which settings control it.

## Waiting on the owner

- **Half-screen and phone layouts:** samples were sent in chat 2 (2 × 2 home grid, smaller photo titles, About me side-by-side on half screens and lifted above the corner animations on phones, smaller artwork on phone detail pages). The owner liked them apart from the corner animations, which were then fixed separately (#40). The layouts themselves are not on the site yet; ask before applying. On phones the "Milo." logo overlaps the titles on the Projects and Zines page; the samples would fix that.
- **Sculpture tab as a walkable world:** the owner will build a small character (with its walk) and hills in Blender, and send them as `.glb` files. Plan: Three.js on the Sculpture tab, slightly tilted bird's-eye camera following the character, arrow keys/WASD and tap-to-move, sculptures placed in timeline order. Nothing built yet. The owner makes everything visual themselves; only connect their files and add the controls.

- Titles and descriptions for the other Graphic Design pieces (`2-…` in `DETAIL_INFO`) and every Sculpture piece (`3-…`). They're still the placeholder "Title". The NHS Information Pamphlet (2-34) in Projects and Zines has no description yet.
- Whether the posters should have descriptions at all. Right now Posters shows the image only.
- Whether files 11 and 22 belong in Posters. They were put there provisionally.
- The Resume link address in `ABOUT_ME`. It's empty now, so it shows but can't be clicked. (Contact and Instagram are done.)
- Folder logos and any folder animation. The owner is designing these. Until then each folder uses its first image as its cover.
- Whether the bottom-left animation should move out of the way on phones when About me opens.
- Hover animations for the four home-page artworks (`HOVER_ANIMATIONS`). The owner makes these.
- More Sketches (artwork 4) images, if any. It has one so far: Charcoal Still Life (4-1).

## How the owner likes to work

- Explain the terms and the steps in plain words as you go; the owner wants to learn.
- When asked for samples, make them in a copy in the scratchpad and send screenshots; don't change the site.
- Fix spelling and punctuation in their text and list what was fixed.

## Possible clean-up (ask first)

- `editor.js` is empty (1 byte) and isn't used by the page.
- `images/error 5` and `images/error6` look like leftover uploads and aren't used.
- `images/art2.pdf` is the Sewing zine's source. The pages were made from it (rendered at 360 dpi, cropped to the trim, 720×1080 `.webp`, plus 120×180 `-pixel` copies).

## Things worth knowing

- Running `tools/make-web-images.py` also rewrites the Black Sabbath copies (`images/thumb/art2-detail8.jpg` and `images/large/art2-detail8.jpg`). Undo those two with `git checkout` before committing.
- The Black Sabbath mockup was generated with a Python script. The script and its source images weren't kept, so a change to the mockup means rebuilding it from the front cover, back and disc images.
- These notes are in the public repo. GitHub Pages also publishes `.md` files as pages, so nothing private belongs in them.
