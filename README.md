# Milo..github.io

## Adding a detail image

1. Upload it as `images/artN-detailM.jpg` (N = artwork, M = detail number).
2. In `script.js`, add the number M to that artwork's list in `DETAIL_IMAGES`.
3. Add a title and text for it in `DETAIL_INFO` (key `"N-M"`).

For fast loading, also add smaller copies with the same file name:

- `images/thumb/` — 800 px wide, JPG, quality about 80 (used in the grid)
- `images/large/` — 2000 px on the longest side, JPG, quality about 80 (used when opened)

If you skip this, the site uses the original file instead. It works, just loads slower.
`tools/make-web-images.py` can make both copies automatically.

## Bottom animation

The looping animation at the bottom of the front page is `images/bottom-animation.mp4`
(with `images/bottom-animation-poster.jpg` shown while it loads).

- To replace it, upload a new MP4 with the same name. H.264, no sound, ideally under 5 MB.
- Make the last frame lead straight into the first so the loop has no jump.
- It fills the full width and is cropped top and bottom to fit, so keep the shape centred.
- It runs behind the artworks (blurred where it passes behind them) and off the right and bottom edges. Size and position: `--bottom-animation-width`, `--bottom-animation-left` and `--bottom-animation-up` in `style.css`. Speed: `ANIMATION_SPEED` in `script.js`.
- The curled end of the first render (mirrored and cropped) (`images/bottom-animation-left.mp4`) sits in the bottom left. Size and position: `--left-animation-width`, `--left-animation-left` and `--left-animation-bottom` in `style.css`.
- Both corner animations are laid out as they look on a full-screen Mac (1440 × 900) and scale with the screen's width, so every screen (half screens, tablets, phones) shows the same part of them, cut off at the same place. On monitors wider in shape than the Mac they scale with the screen's height instead, so they sit as high as on the Mac. Their numbers are in pixels on that Mac screen.
- Site background: `images/site-background.jpg`, faded into black: about 15% opacity in the darker parts, with the brightest parts capped at 10%. Home page only; the detail pages are plain black.

## Opening intro

The site opens on black with `images/intro.gif` full screen. When it finishes, the period fades and un-blurs into a window showing the portfolio, then it zooms into the period until the portfolio fills the screen. Fade and blur: `INTRO_FADE` and `INTRO_BLUR`. Click or press any key to skip. Timing is at the top of `script.js` (`INTRO_GIF_LENGTH`, `INTRO_HOLD`, `INTRO_ZOOM`). If the GIF is replaced, update `INTRO_GIF_LENGTH` and `INTRO_DOT` (where the period is, in % of the GIF).

## Cohort

The "Cohort" dropdown in the top right lists `COLLABORATORS` in `script.js`. Add one line per link: `{ name: "Friend Name", url: "https://their-site.com" },`

## Metallic Sigilism view

Clicking on either chrome animation on the homepage freezes the right-hand one on its current frame and glides it into the middle of the screen, shown whole. Closing glides it back and it carries on playing from the same moment. Glide speed: `SIGIL_MOVE` in `script.js`.

## Hover animations

Put a short looping MP4 (black background, about 800 x 800) in `images/hover/` and set its path in `HOVER_ANIMATIONS` in `script.js`, e.g. `1: "images/hover/art1.mp4"`. It plays over that artwork while hovering.

## Detail page titles

Each detail page shows its title, with the subheading typing itself out underneath. Both line up with the left edge of the Milo logo.

- Titles: `DETAIL_TITLES` in `script.js`.
- Subheadings: the description for that artwork in `index.html` (hidden on the homepage, shown on the detail page).

## Open photo

When a detail image is clicked, the logo hides and its title (`title` in `DETAIL_INFO` in `script.js`) shows big on the left, starting a quarter of the way down the screen, centred, with its `text` underneath (lined up with the left edge). Every photo has a placeholder title "Title" to replace.

## Folders inside a detail page

Graphic Design opens on two folders, "Projects and Zines" and "Posters". Clicking a folder shows only its images; "Back to folders" or Escape goes back. Set them up in `DETAIL_FOLDERS` in `script.js`:
- `name`: shown under the folder.
- `logo`: your folder logo, e.g. `images/folders/posters.png`. A `.gif` works, and so does an `.mp4` or `.webm`, which loops muted. Left as `""`, the folder's first image is used as a stand-in cover.
- `images`: the detail image numbers in that folder, in order.
- `scroll: true` (set on Projects and Zines): the folder is one long page on the right-hand side that you scroll down. Each piece fills a screen: its title (from `DETAIL_INFO`) on top, its text in small type under the title, then the piece as large as fits. Pieces don't open when clicked; the zine still flips.
- `photoOnly: true` (set on Posters): clicking an image shows just the image, centred on the screen, with no title or description.

Any other artwork can get folders the same way.

## Flipbook zines

In Graphic Design > Projects and Zines, the Sewing booklet (first piece) and the NHS NYC mini zine (last piece) are shown as books you can flip. Each has its own flipbook, so several zines can sit on one page. Click the right page or the `--->` arrow to turn forward, and the left page or the `<---` arrow to go back. The arrow keys turn the zine nearest the middle of the screen. The pages underneath poke out very slightly at the outer edges. Each turn is shown in a few still frames like stop motion, with the pages slightly pixelated while they turn.

Set up in `DETAIL_ZINES` in `script.js`. The pages are `images/zine/sewing-01.webp` to `sewing-12.webp` and `images/zine/nhs-01.webp` to `nhs-04.webp`, each with a small `-pixel` copy that is shown while a page turns. `FLIP_TIME` sets how long a turn takes and `FLIP_FRAMES` how many still frames it is shown in.

## About me

Clicking "About me" opens a card laid out like the About me design: the drawing (`images/about-drawing.webp`, light lines on a see-through background, shown 10% bigger than in the design, and moved a little left so its spikes don't sit behind the text) on the left, and the name, paragraph and links on the right. It fades in (`ABOUT_FADE` in `script.js`, 0.8 seconds) while the logo, Cohort and the four artworks with their names fade out. Its dark grey tint (the same grey as the design) covers the whole page, with the bottom-left and bottom-right animations on top. The bottom-right animation slides down and to the right at the same speed, just far enough that it doesn't cover any of the text. Click outside it or press Escape to close it; that click only closes it. On phones the drawing sits above the words.

Edit `ABOUT_ME` in `script.js`:
- `name`: the heading. Words listed in `greyWords` show in light grey.
- `text`: the paragraph.
- `links`: Contact, Instagram and Resume. Put each address in `href`. Empty links show but can't be clicked. Contact uses `dropdown` instead: clicking it shows the email address underneath (milosraimes@gmail.com), and clicking the address copies it, with "Copied to clipboard" flashing in the top left in the pixel font. Instagram opens the Instagram page in a new tab.

## Click dots

Every click or tap makes a few tiny whitish-grey pixels pop off the cursor and fade, very quickly. Settings are in `CLICK_DOTS` in `script.js`: how many dots (`count`, 0 turns it off), their `size`, how far they fly (`distance`), how long they last (`time`) and their `colors`. It's skipped for visitors whose device asks for reduced motion.
