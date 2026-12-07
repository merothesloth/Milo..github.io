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

## Bottom ticker strip

Replace `images/ticker.png` with your own artwork (the bottom bar). The bar above it repeats the word in `TEXT_BAR_WORD` (script.js), moving the opposite way; its speed is `TEXT_BAR_SPEED`.

- Size: **3840 × 96 px** (shown 48 px tall on computers, 40 px on phones)
- Any width works; it is scaled to the strip height and repeated end to end.
- **The left and right edges must join seamlessly**, because the tile repeats with no gap.
- PNG (transparency allowed) or JPG. Keep it under about 500 KB.
- It scrolls right to left. Speed is `TICKER_SPEED` at the top of `script.js` (pixels per second).
- If `images/ticker.png` is deleted, the strip disappears and the gallery uses the space.
