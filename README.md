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
- It runs behind the artworks (blurred where it passes behind them) and off the right and bottom edges. Size and position: `--bottom-animation-width`, `--bottom-animation-left` and `--bottom-animation-top` in `style.css`. Speed: `ANIMATION_SPEED` in `script.js`.
- The curled end of the first render (mirrored and cropped) (`images/bottom-animation-left.mp4`) sits in the bottom left. Size and position: `--left-animation-width`, `--left-animation-left` and `--left-animation-bottom` in `style.css`.
- Site background: `images/site-background.jpg`, darkened to 5% brightness (same as 5% opacity on black). To change it, replace that file with a new image darkened the same way.
- Embossed text: every piece of text has a raised look. Strength: `--emboss-light` and `--emboss-dark` at the end of `style.css` (0 turns that edge off).
