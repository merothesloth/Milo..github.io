# Notes for Claude

This repo is Milo's portfolio site, a plain static site (`index.html`, `script.js`, `style.css`, `images/`) served by GitHub Pages. There is no build step. Read `HANDOFF.md` for where the work stands and what's still to do. `README.md` is the owner's guide to every feature and setting.

## Rules from the owner

- **Don't make animations.** The owner designs them. Only build an animation when it's asked for directly.
- **Fixing their text:** fix all spelling and punctuation, but don't change their words.
- **Keep this project separate.** Don't bring in anything from other projects, and don't carry this one into other chats.
- Keep replies short and plain. The owner isn't a programmer.

## How to work

- Branch from the latest `main` for each new change. Keep adding to the same branch while its pull request is still open. You open the pull requests and the owner merges them.
- Push the branch, then open a pull request (`gh api repos/merothesloth/Milo..github.io/pulls`). Check whether it's merged before adding to it (`gh api .../pulls/N --jq .merged`). After a merge, start a fresh branch from `main`.
- Update `README.md` when a feature or setting changes, and `HANDOFF.md` when the open items change.
- Settings the owner edits sit at the top of `script.js` under `EDIT HERE` comments (`DETAIL_IMAGES`, `DETAIL_INFO`, `DETAIL_FOLDERS`, `DETAIL_ZINES`, `ABOUT_ME`, `COLLABORATORS`, …). Keep the comments current.
- Every new or replaced detail image also needs copies in `images/thumb/` (800 px wide) and `images/large/` (about 2000 px). `tools/make-web-images.py` makes both.

## Testing

- Serve the site with `python3 -m http.server 8765` and check it with Playwright, on desktop (1440×900) and phone (390×844). Watch for page errors.
- The intro plays first. Wait about 800 ms, then click the middle of the screen to skip it.
- The Typekit fonts are blocked in the cloud sandbox, so screenshots show fallback fonts. That isn't a bug.
