/* ======================================================
   PORTFOLIO — SCRIPT.JS
====================================================== */

/* ======================================================
   EDIT HERE: DETAIL IMAGES
   Which detail images each artwork has, by number.
   Example: 1: [1, 2, 3] shows images/art1-detail1.jpg,
   images/art1-detail2.jpg and images/art1-detail3.jpg.

   Fast-loading copies live in images/thumb/ (800px wide,
   used in the grid) and images/large/ (2000px, used when
   an image is opened). If a copy is missing, the original
   in images/ is used instead, so new uploads still work.
====================================================== */
const DETAIL_IMAGES = {
    1: [1, 2, 3, 4, 5, 6, 20, 21],
    2: [1, 4, 8, 9, 10, 11, 12, 14, 17, 19, 22, 27, 29, 30, 31, 33],
    3: [1, 2, 3, 4, 5],
    4: []
};

/* ======================================================
   EDIT HERE: TITLE AND DESCRIPTION FOR EACH DETAIL IMAGE
   The key is "ARTWORK NUMBER-DETAIL IMAGE NUMBER".
   Example: "1-2" is images/art1-detail2.jpg
   Shown on the left when the image is clicked: the title
   in the header font, the text typed out underneath.
   Leave either one as "" if you don't want it.
====================================================== */
const DETAIL_INFO = {
    "1-1":  { title: "Title", text: "flower inspired amazing cool stuff" },
    "1-2":  { title: "", text: "" },
    "1-3":  { title: "", text: "" },
    "1-4":  { title: "", text: "" },
    "1-5":  { title: "", text: "" },
    "1-6":  { title: "", text: "" },
    "1-20": { title: "", text: "" },
    "1-21": { title: "", text: "" },

    "2-1":  { title: "", text: "" },
    "2-4":  { title: "", text: "" },
    "2-8":  { title: "", text: "" },
    "2-9":  { title: "", text: "" },
    "2-10": { title: "", text: "" },
    "2-11": { title: "", text: "" },
    "2-12": { title: "", text: "" },
    "2-14": { title: "", text: "" },
    "2-17": { title: "", text: "" },
    "2-19": { title: "", text: "" },
    "2-22": { title: "", text: "" },
    "2-27": { title: "", text: "" },
    "2-29": { title: "", text: "" },
    "2-30": { title: "", text: "" },
    "2-31": { title: "", text: "" },
    "2-33": { title: "", text: "" },

    "3-1":  { title: "", text: "" },
    "3-2":  { title: "", text: "" },
    "3-3":  { title: "", text: "" },
    "3-4":  { title: "", text: "" },
    "3-5":  { title: "", text: "" }
};

/* ======================================================
   EDIT HERE: ANIMATION SPEED
   1 = normal speed, 0.7 = 30% slower, 0.5 = half speed.
====================================================== */
const ANIMATION_SPEED = 0.7;

/* ======================================================
   EDIT HERE: COLLABORATORS (top-right dropdown)
   One line per link, for example:
   { name: "Friend Name", url: "https://their-site.com" },
====================================================== */
const COLLABORATORS = [
    { name: "Alex", url: "https://syrvetra.github.io/GraphicDesignPortfolio/#work" },
    { name: "Derin", url: "http://derinna.com" },
];

/* ======================================================
   EDIT HERE: HOVER ANIMATIONS for the four homepage pieces
   Put a short looping video (MP4, black background, about
   800 x 800) in images/hover/ and write its path here, e.g.
   1: "images/hover/art1.mp4". Leave "" for no animation.
====================================================== */
const HOVER_ANIMATIONS = {
    1: "",
    2: "",
    3: "",
    4: ""
};

/* ======================================================
   OPENING INTRO TIMING (milliseconds)
   INTRO_GIF_LENGTH  how long intro.gif plays (5280 now;
                     change it if the GIF is replaced)
   INTRO_HOLD        time on the last frame before zooming
   INTRO_FADE        how long the period takes to fade into the
                     portfolio (part of INTRO_HOLD)
   INTRO_BLUR        how blurred the portfolio starts, in px
   INTRO_ZOOM        how long the zoom into the period takes
   INTRO_DOT         where the period is in the GIF, in %
                     (x, y = centre; r = radius, % of width)
====================================================== */
const INTRO_GIF_LENGTH = 5280;
const INTRO_HOLD = 1000;
const INTRO_FADE = 800;
const INTRO_BLUR = 14;
const INTRO_ZOOM = 1400;
const INTRO_DOT = { x: 92.27, y: 66.94, r: 4.7 };

const TYPING_SPEED = 24; /* milliseconds per letter */

/* ======================================================
   EDIT HERE: DETAIL PAGE TITLES
   The big title on each detail page. The subheading under
   it is the description written in index.html.
====================================================== */
const DETAIL_TITLES = {
    1: "Clothing Design",
    2: "Graphic Design",
    3: "Sculpture",
    4: "Sketches"
};



document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.querySelector("#gallery");
    const artworks = Array.from(document.querySelectorAll(".artPiece"));
    const detailPage = document.querySelector("#detailPage");
    const detailImage = document.querySelector("#detailImage");
    const detailTitle = document.querySelector("#detailTitle");
    const detailText = document.querySelector("#detailText");
    const leftColumn = document.querySelector("#leftColumn");
    const rightColumn = document.querySelector("#rightColumn");
    const detailLayout = document.querySelector("#detailLayout");
    const introGif = document.querySelector("#introGif");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let artworkOpen = false;
    let focusOpen = false;
    let closeArtworkTimer = null;
    let typingTimer = null;
    let loadToken = 0;

    /* --------------------------------------------------
       IMAGE PATHS
       Tries the fast copy first, then the original file
       with each common extension.
    -------------------------------------------------- */
    const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];

    function imageCandidates(baseName, size) {
        return [
            `images/${size}/${baseName}.jpg`,
            ...EXTENSIONS.map(extension => `images/${baseName}.${extension}`)
        ];
    }

    /* Sets img.src to the first candidate that loads. */
    function loadWithFallback(image, candidates, onDone) {
        let index = 0;
        const handleError = () => {
            index += 1;
            if (index < candidates.length) {
                image.src = candidates[index];
            } else {
                image.removeEventListener("error", handleError);
                if (onDone) onDone(false);
            }
        };
        image.addEventListener("error", handleError);
        image.addEventListener("load", () => {
            image.removeEventListener("error", handleError);
            if (onDone) onDone(true);
        }, { once: true });
        image.src = candidates[0];
    }

    /* --------------------------------------------------
       FOCUS VIEW ELEMENTS
       Clicking a detail image shows it large on the
       right, with its title and typed text on the left.
    -------------------------------------------------- */
    const focusInfo = document.createElement("div");
    focusInfo.id = "focusInfo";

    const focusTitle = document.createElement("h1");
    focusTitle.id = "focusTitle";

    const focusDescription = document.createElement("p");
    focusDescription.id = "detailWorkDescription";
    focusDescription.setAttribute("aria-live", "polite");

    focusInfo.append(focusTitle, focusDescription);
    leftColumn.appendChild(focusInfo);

    const focusView = document.createElement("div");
    focusView.id = "focusView";
    focusView.setAttribute("role", "button");
    focusView.setAttribute("aria-label", "Close and return to all details");
    focusView.tabIndex = -1;

    const focusImage = document.createElement("img");
    focusImage.id = "focusImage";
    focusImage.alt = "";
    focusView.appendChild(focusImage);
    detailLayout.appendChild(focusView);

    focusView.addEventListener("click", closeFocus);

    function typeText(text) {
        if (typingTimer !== null) {
            clearTimeout(typingTimer);
            typingTimer = null;
        }

        focusDescription.textContent = "";
        focusDescription.classList.remove("typing");
        if (!text) return;

        if (reduceMotion) {
            focusDescription.textContent = text;
            return;
        }

        focusDescription.classList.add("typing");
        let characterIndex = 0;

        function typeNextCharacter() {
            characterIndex += 1;
            focusDescription.textContent = text.slice(0, characterIndex);

            if (characterIndex < text.length) {
                typingTimer = setTimeout(typeNextCharacter, TYPING_SPEED);
            } else {
                typingTimer = null;
                focusDescription.classList.remove("typing");
            }
        }

        typingTimer = setTimeout(typeNextCharacter, 250);
    }

    /* DETAIL PAGE SUBHEADING: types itself out. */
    let subheadingTimer = null;
    function typeSubheading(text) {
        clearTimeout(subheadingTimer);
        detailText.textContent = "";
        detailText.classList.remove("typing");
        if (!text) return;
        if (reduceMotion) { detailText.textContent = text; return; }
        detailText.classList.add("typing");
        let index = 0;
        const next = () => {
            index += 1;
            detailText.textContent = text.slice(0, index);
            if (index < text.length) subheadingTimer = setTimeout(next, TYPING_SPEED);
            else detailText.classList.remove("typing");
        };
        subheadingTimer = setTimeout(next, 250);
    }

    /* Line the title and subheading up with the left edge
       of the Milo logo. */
    const logoImage = document.querySelector("#introGif");
    const layoutLeft = element => {
        let x = 0;
        for (let node = element; node; node = node.offsetParent) x += node.offsetLeft;
        return x;
    };
    function alignDetailText() {
        if (!logoImage || !artworkOpen) return;
        const logoLeft = layoutLeft(logoImage) + logoImage.offsetWidth * (78 / 1920);
        [detailText].forEach(element => {
            element.style.removeProperty("left");
            const shift = logoLeft - layoutLeft(element);
            element.style.setProperty("position", "relative", "important");
            element.style.setProperty("left", shift + "px", "important");
        });
    }
    window.addEventListener("resize", alignDetailText);

    /* --------------------------------------------------
       FOCUS HEADING: large title that replaces the logo
       while a detail image is open.
    -------------------------------------------------- */
    const focusHeading = document.createElement("div");
    focusHeading.id = "focusHeading";
    focusHeading.setAttribute("role", "button");
    focusHeading.hidden = true;
    document.body.appendChild(focusHeading);
    const introHeader = document.querySelector("#intro");
    const headingCanvas = document.createElement("canvas").getContext("2d");
    const LOGO_M_TOP = 364 / 1080;   // top of the "M" inside the GIF
    const LOGO_M_BOTTOM = 805 / 1080; // bottom of "Milo." inside the GIF
    const LOGO_EDGE = 78 / 1920;     // left edge of the "M" inside the GIF

    function placeFocusHeading() {
        if (focusHeading.hidden || !logoImage) return;
        const r = logoImage.getBoundingClientRect();
        const capHeight = r.height * (LOGO_M_BOTTOM - LOGO_M_TOP);
        const style = getComputedStyle(focusHeading);
        headingCanvas.font = style.fontWeight + " 100px " + style.fontFamily;
        const ascent = headingCanvas.measureText("M").actualBoundingBoxAscent || 72;
        let size = 100 * capHeight / ascent;
        const left = r.left + r.width * LOGO_EDGE;
        focusHeading.style.left = left + "px";
        focusHeading.style.fontSize = size + "px";
        /* Shrink a long title so it still fits on screen. */
        const room = window.innerWidth - left * 2;
        const width = focusHeading.getBoundingClientRect().width;
        if (width > room) {
            size *= room / width;
            focusHeading.style.fontSize = size + "px";
        }
        /* Sit on the same line as the logo's letters. */
        const probe = document.createElement("span");
        probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
        focusHeading.appendChild(probe);
        focusHeading.style.top = "0px";
        const baselineOffset = probe.getBoundingClientRect().top - focusHeading.getBoundingClientRect().top;
        probe.remove();
        focusHeading.style.top = (r.top + r.height * LOGO_M_BOTTOM - baselineOffset) + "px";
        placeFocusInfo();
    }
    /* Header and text start under the big title, lined up
       with its left edge (on wide screens). */
    function placeFocusInfo() {
        focusInfo.style.removeProperty("top");
        focusInfo.style.removeProperty("left");
        focusDescription.style.removeProperty("max-height");
        focusInfo.style.removeProperty("margin-top");
        if (focusHeading.hidden) return;
        if (getComputedStyle(focusInfo).position !== "absolute") {
            /* Phones: push the header down below the big title. */
            const gap = focusHeading.getBoundingClientRect().bottom + 16 - focusInfo.getBoundingClientRect().top;
            if (gap > 0) focusInfo.style.setProperty("margin-top", gap + "px", "important");
            return;
        }
        const parent = focusInfo.offsetParent || detailLayout;
        const parentRect = parent.getBoundingClientRect();
        const headingRect = focusHeading.getBoundingClientRect();
        const top = headingRect.bottom + window.innerHeight * 0.06 - parentRect.top;
        focusInfo.style.setProperty("top", top + "px", "important");
        focusInfo.style.setProperty("left", (headingRect.left - parentRect.left) + "px", "important");
        const textTop = focusDescription.getBoundingClientRect().top;
        focusDescription.style.maxHeight = Math.max(window.innerHeight - textTop - 40, 120) + "px";
    }
    function showFocusHeading(text) {
        if (!text) { hideFocusHeading(); return; }
        focusHeading.textContent = text;
        focusHeading.hidden = false;
        placeFocusHeading();
        if (document.fonts) document.fonts.ready.then(placeFocusHeading);
        if (introHeader) introHeader.classList.add("is-replaced");
    }
    function hideFocusHeading() {
        focusHeading.hidden = true;
        if (introHeader) introHeader.classList.remove("is-replaced");
    }
    focusHeading.addEventListener("click", () => closeFocus());
    window.addEventListener("resize", placeFocusHeading);

    function openFocus(gridImage) {
        const key = gridImage.dataset.detailKey;
        const info = DETAIL_INFO[key] || {};

        /* The page title takes the logo's place, at the
           logo's size (no typing). Below it: the image's own
           header (its title in DETAIL_INFO), then its text. */
        focusTitle.textContent = info.title || "";
        focusTitle.hidden = !info.title;
        showFocusHeading(detailTitle.textContent);

        /* Show the grid copy straight away, then swap in
           the sharper large copy once it has loaded. */
        focusImage.src = gridImage.currentSrc || gridImage.src;
        focusImage.alt = gridImage.alt;

        const large = new Image();
        const requested = key;
        loadWithFallback(large, imageCandidates(gridImage.dataset.baseName, "large"), ok => {
            if (ok && focusOpen && focusImage.dataset.key === requested) {
                focusImage.src = large.src;
            }
        });
        focusImage.dataset.key = key;

        focusOpen = true;
        detailPage.classList.add("focused");
        typeText(info.text || "");
        focusView.focus({ preventScroll: true });
        detailPage.scrollTop = 0;
        placeFocusInfo();
    }

    function closeFocus() {
        if (!focusOpen) return;
        focusOpen = false;
        detailPage.classList.remove("focused");
        typeText("");
        hideFocusHeading();
    }

    /* --------------------------------------------------
       MASONRY LAYOUT
    -------------------------------------------------- */
    function updateMasonryRows() {
        const styles = window.getComputedStyle(rightColumn);
        const rowHeight = parseFloat(styles.gridAutoRows) || 8;
        const rowGap = parseFloat(styles.rowGap) || 16;
        const rowUnit = rowHeight + rowGap;

        rightColumn.querySelectorAll(".artboard.is-loaded").forEach(artboard => {
            const image = artboard.querySelector("img");
            const renderedHeight = image.getBoundingClientRect().height;
            const span = Math.max(1, Math.ceil((renderedHeight + rowGap) / rowUnit));
            artboard.style.gridRowEnd = `span ${span}`;
        });
    }

    let masonryFrame = null;
    function scheduleMasonryUpdate() {
        if (masonryFrame !== null) cancelAnimationFrame(masonryFrame);
        masonryFrame = requestAnimationFrame(() => {
            masonryFrame = null;
            updateMasonryRows();
        });
    }

    /* --------------------------------------------------
       DETAIL IMAGE GRID
       Images fade in one after another, in order, so the
       layout never jumps around while they load.
    -------------------------------------------------- */
    function buildDetailGrid(artworkNumber) {
        const token = ++loadToken;
        const numbers = DETAIL_IMAGES[artworkNumber] || [];
        const slots = [];
        let nextToReveal = 0;

        function revealReady() {
            if (token !== loadToken) return;
            while (nextToReveal < slots.length && slots[nextToReveal].done) {
                const slot = slots[nextToReveal];
                if (slot.ok) {
                    slot.artboard.classList.add("is-loaded");
                    slot.artboard.style.transitionDelay = `${Math.min(nextToReveal, 8) * 40}ms`;
                } else {
                    slot.artboard.remove();
                }
                nextToReveal += 1;
            }
            scheduleMasonryUpdate();
        }

        numbers.forEach((detailNumber, index) => {
            const key = `${artworkNumber}-${detailNumber}`;
            const baseName = `art${artworkNumber}-detail${detailNumber}`;

            const artboard = document.createElement("div");
            artboard.className = "artboard";

            const image = document.createElement("img");
            image.alt = (DETAIL_INFO[key] && DETAIL_INFO[key].title) || `Artwork ${artworkNumber} detail ${detailNumber}`;
            image.decoding = "async";
            image.dataset.detailKey = key;
            image.dataset.baseName = baseName;
            image.tabIndex = 0;
            image.setAttribute("role", "button");
            if (index < 6) image.fetchPriority = "high";

            image.addEventListener("click", event => {
                event.preventDefault();
                event.stopPropagation();
                openFocus(image);
            });
            image.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openFocus(image);
                }
            });

            artboard.appendChild(image);
            rightColumn.appendChild(artboard);

            const slot = { artboard, done: false, ok: false };
            slots.push(slot);

            loadWithFallback(image, imageCandidates(baseName, "thumb"), ok => {
                const finish = () => {
                    slot.done = true;
                    slot.ok = ok;
                    revealReady();
                };
                if (ok && image.decode) image.decode().then(finish, finish);
                else finish();
            });
        });
    }

    /* --------------------------------------------------
       OPEN ARTWORK DETAIL PAGE
    -------------------------------------------------- */
    function openArtwork(piece) {
        if (closeArtworkTimer) {
            clearTimeout(closeArtworkTimer);
            closeArtworkTimer = null;
        }

        const mainImage = piece.querySelector("img");
        const title = piece.querySelector("h2");
        const description = piece.querySelector("p");
        const artworkClass = Array.from(piece.classList).find(className => /^art\d+$/.test(className));
        const artworkNumber = artworkClass ? artworkClass.replace("art", "") : null;

        artworkOpen = true;
        closeFocus();

        /* Small copy first (already loaded on the homepage),
           then the sharper large copy. */
        detailImage.src = mainImage.currentSrc || mainImage.src;
        detailImage.alt = mainImage.alt || title.textContent;
        if (artworkClass) {
            const large = new Image();
            loadWithFallback(large, imageCandidates(artworkClass, "large"), ok => {
                if (ok && artworkOpen) detailImage.src = large.src;
            });
        }

        const customTitle = artworkNumber && DETAIL_TITLES[artworkNumber];
        detailTitle.textContent = customTitle || title.textContent;
        typeSubheading(description ? description.textContent.trim() : "");
        rightColumn.innerHTML = "";
        rightColumn.scrollTop = 0;

        if (artworkNumber) buildDetailGrid(artworkNumber);

        detailPage.style.display = "block";
        requestAnimationFrame(() => {
            alignDetailText();
            detailPage.classList.add("active");
            scheduleMasonryUpdate();
        });
    }

    /* --------------------------------------------------
       CLOSE ARTWORK DETAIL PAGE
    -------------------------------------------------- */
    function closeArtwork() {
        closeFocus();
        artworkOpen = false;
        loadToken += 1;

        detailPage.classList.remove("active");
        if (closeArtworkTimer) clearTimeout(closeArtworkTimer);
        closeArtworkTimer = setTimeout(() => {
            if (!artworkOpen) detailPage.style.display = "none";
            closeArtworkTimer = null;
        }, 450);
    }

    /* GIF back button */
    if (introGif) {
        introGif.addEventListener("click", () => {
            if (artworkOpen) closeArtwork();
        });
    }

    /* Click homepage artworks to open */
    artworks.forEach(piece => {
        piece.addEventListener("click", () => {
            if (!dragMoved) openArtwork(piece);
        });
    });

    /* --------------------------------------------------
       KEYBOARD CONTROLS
    -------------------------------------------------- */
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            if (focusOpen) {
                closeFocus();
                return;
            }
            if (artworkOpen) {
                closeArtwork();
                return;
            }
        }

        if (artworkOpen || !gallery) return;
        if (event.key === "ArrowRight") gallery.scrollBy({ left: 420, behavior: "smooth" });
        if (event.key === "ArrowLeft") gallery.scrollBy({ left: -420, behavior: "smooth" });
    });

    /* --------------------------------------------------
       MOUSE WHEEL / TRACKPAD HOMEPAGE SCROLL
    -------------------------------------------------- */
    if (gallery) {
        gallery.addEventListener("wheel", event => {
            if (artworkOpen) return;
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
            event.preventDefault();
            gallery.scrollLeft += event.deltaY;
        }, { passive: false });
    }

    /* --------------------------------------------------
       CLICK-AND-DRAG HOMEPAGE SCROLL
    -------------------------------------------------- */
    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    let dragMoved = false;

    if (gallery) {
        gallery.addEventListener("mousedown", event => {
            if (artworkOpen || event.button !== 0) return;
            if (event.target.closest("a, button")) return;

            dragging = true;
            dragMoved = false;
            startX = event.pageX;
            startScroll = gallery.scrollLeft;
            gallery.classList.add("dragging");
        });

        window.addEventListener("mousemove", event => {
            if (!dragging) return;
            const distance = event.pageX - startX;
            if (Math.abs(distance) > 5) dragMoved = true;
            gallery.scrollLeft = startScroll - distance;
        });

        window.addEventListener("mouseup", () => {
            if (!dragging) return;
            dragging = false;
            gallery.classList.remove("dragging");
            setTimeout(() => { dragMoved = false; }, 0);
        });

        gallery.addEventListener("click", event => {
            if (!dragMoved) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            dragMoved = false;
        }, true);
    }

    /* --------------------------------------------------
       HOMEPAGE HOVER EFFECTS
    -------------------------------------------------- */
    artworks.forEach(piece => {
        piece.addEventListener("mouseenter", () => {
            if (artworkOpen) return;
            artworks.forEach(other => {
                if (other !== piece) other.classList.add("dimmed");
            });
            piece.classList.add("hovered");
        });

        piece.addEventListener("mouseleave", () => {
            artworks.forEach(other => {
                other.classList.remove("dimmed", "hovered");
            });
            hideVignette();
        });

        piece.addEventListener("mouseenter", () => {
            if (!artworkOpen) showVignette(piece);
        });
    });

    /* --------------------------------------------------
       HOVER VIGNETTE
       Centres a clear area on the hovered artwork and
       fades everything else to black.
    -------------------------------------------------- */
    const vignette = document.querySelector("#hoverVignette");
    let vignettePiece = null;

    function placeVignette() {
        if (!vignette || !vignettePiece) return;
        const box = vignettePiece.getBoundingClientRect();
        vignette.style.setProperty("--vignette-x", `${box.left + box.width / 2}px`);
        vignette.style.setProperty("--vignette-y", `${box.top + box.height / 2}px`);
        vignette.style.setProperty("--vignette-w", `${box.width * 1.15}px`);
        vignette.style.setProperty("--vignette-h", `${box.height * 0.95}px`);
    }

    function showVignette(piece) {
        vignettePiece = piece;
        placeVignette();
        if (vignette) vignette.classList.add("is-visible");
    }

    function hideVignette() {
        if (vignette) vignette.classList.remove("is-visible");
    }

    if (gallery) gallery.addEventListener("scroll", placeVignette, { passive: true });
    window.addEventListener("resize", placeVignette);

    /* --------------------------------------------------
       BLUR BEHIND ARTWORKS
       One soft-edged blur band stretches across the whole
       row of artworks, connecting them, so the animation
       is blurred wherever it passes behind the artworks,
       their text or the gaps between them. While an
       artwork is hovered, an extra patch blurs it more.
    -------------------------------------------------- */
    const blurLayer = document.querySelector("#blurPatches");
    const blurBand = document.createElement("div");
    blurBand.className = "blur-patch blur-band";
    if (blurLayer) blurLayer.appendChild(blurBand);

    const blurPatches = artworks.map(() => {
        const patch = document.createElement("div");
        patch.className = "blur-patch blur-hover";
        if (blurLayer) blurLayer.appendChild(patch);
        return patch;
    });
    const BLUR_PADDING = 110; /* same as --blur-fade in style.css */

    function placePatch(patch, left, top, right, bottom) {
        patch.style.width = `${right - left + BLUR_PADDING * 2}px`;
        patch.style.height = `${bottom - top + BLUR_PADDING * 2}px`;
        patch.style.transform = `translate(${left - BLUR_PADDING}px, ${top - BLUR_PADDING}px)`;
    }

    function placeBlurPatches() {
        if (!artworks.length) return;
        const boxes = artworks.map(piece => piece.getBoundingClientRect());

        /* The band: from the first artwork to the last. */
        placePatch(
            blurBand,
            Math.min(...boxes.map(box => box.left)),
            Math.min(...boxes.map(box => box.top)),
            Math.max(...boxes.map(box => box.right)),
            Math.max(...boxes.map(box => box.bottom))
        );

        /* Extra blur behind the hovered artwork. */
        artworks.forEach((piece, index) => {
            const box = boxes[index];
            placePatch(blurPatches[index], box.left, box.top, box.right, box.bottom);
            blurPatches[index].classList.toggle("is-hovered", piece.classList.contains("hovered"));
        });
    }

    let blurFrame = null;
    function scheduleBlurPatches() {
        if (blurFrame !== null) return;
        blurFrame = requestAnimationFrame(() => {
            blurFrame = null;
            placeBlurPatches();
        });
    }

    placeBlurPatches();
    if (gallery) gallery.addEventListener("scroll", scheduleBlurPatches, { passive: true });
    window.addEventListener("resize", scheduleBlurPatches);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleBlurPatches);
    artworks.forEach(piece => {
        piece.addEventListener("mouseenter", scheduleBlurPatches);
        piece.addEventListener("mouseleave", scheduleBlurPatches);
        piece.addEventListener("transitionend", scheduleBlurPatches);
        const image = piece.querySelector("img");
        if (image && !image.complete) image.addEventListener("load", scheduleBlurPatches, { once: true });
    });
    document.body.addEventListener("transitionend", scheduleBlurPatches);

    /* --------------------------------------------------
       OPENING INTRO
    -------------------------------------------------- */
    const splash = document.querySelector("#introSplash");
    if (splash) {
        const splashImg = splash.querySelector("img");
        let introDone = false;
        let introTimer = null;
        const endIntro = (fadeTime = 600) => {
            if (introDone) return;
            introDone = true;
            clearTimeout(introTimer);
            splash.style.transitionDuration = fadeTime + "ms";
            const leftover = document.querySelector("#introWindow");
            if (leftover) leftover.remove();
            splash.classList.add("is-done");
            document.body.classList.remove("intro-playing");
            setTimeout(() => splash.remove(), fadeTime + 100);
            scheduleBlurPatches();
        };
        /* Where the period sits on screen right now. */
        const dotOnScreen = () => {
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const gw = splashImg.naturalWidth || 1920;
            const gh = splashImg.naturalHeight || 1080;
            const fit = Math.min(vw / gw, vh / gh);
            return {
                x: (vw - gw * fit) / 2 + gw * fit * INTRO_DOT.x / 100,
                y: (vh - gh * fit) / 2 + gh * fit * INTRO_DOT.y / 100,
                r: gw * fit * INTRO_DOT.r / 100
            };
        };
        /* Cut a round window where the period is, so the
           portfolio shows inside it. */
        const setWindow = (dot, radius, cover = 0) => {
            const mask = "radial-gradient(circle at " + dot.x + "px " + dot.y + "px, rgba(0,0,0," + cover + ") " +
                radius + "px, #000 " + (radius + 1) + "px)";
            splash.style.webkitMaskImage = mask;
            splash.style.maskImage = mask;
        };
        /* The period fades away to show the portfolio inside
           it, going from blurred to sharp. */
        const introWindow = document.querySelector("#introWindow");
        const setBlur = (dot, radius, blur) => {
            if (!introWindow) return;
            introWindow.style.left = (dot.x - radius) + "px";
            introWindow.style.top = (dot.y - radius) + "px";
            introWindow.style.width = introWindow.style.height = (radius * 2) + "px";
            const filter = blur > 0.05 ? "blur(" + blur + "px)" : "none";
            introWindow.style.webkitBackdropFilter = filter;
            introWindow.style.backdropFilter = filter;
        };
        const openWindow = () => {
            if (introDone) return;
            const dot = dotOnScreen();
            const duration = reduceMotion ? 0 : INTRO_FADE;
            const startTime = performance.now();
            const step = now => {
                if (introDone) return;
                const t = duration ? Math.min((now - startTime) / duration, 1) : 1;
                const eased = 1 - Math.pow(1 - t, 2);
                setWindow(dot, dot.r, 1 - eased);
                setBlur(dot, dot.r, INTRO_BLUR * (1 - eased));
                if (t < 1) requestAnimationFrame(step);
                else {
                    if (introWindow) introWindow.remove();
                    introTimer = setTimeout(zoomIntro, Math.max(INTRO_HOLD - duration, 0));
                }
            };
            requestAnimationFrame(step);
        };
        /* Zoom into the period: the window grows with it until
           the portfolio fills the screen. No fade. */
        const zoomIntro = () => {
            if (introDone) return;
            const dot = dotOnScreen();
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const farthest = Math.hypot(Math.max(dot.x, vw - dot.x), Math.max(dot.y, vh - dot.y));
            const endScale = farthest / dot.r + 1;
            const duration = reduceMotion ? 0 : INTRO_ZOOM;
            const ease = t => t * t * t;
            splashImg.style.transformOrigin = dot.x + "px " + dot.y + "px";
            const startTime = performance.now();
            const step = now => {
                if (introDone) return;
                const t = duration ? Math.min((now - startTime) / duration, 1) : 1;
                const scale = 1 + (endScale - 1) * ease(t);
                splashImg.style.transform = "scale(" + scale + ")";
                setWindow(dot, dot.r * scale);
                if (t < 1) requestAnimationFrame(step);
                else endIntro(0);
            };
            requestAnimationFrame(step);
        };
        const startIntro = () => {
            clearTimeout(safetyTimer);
            introTimer = setTimeout(openWindow, INTRO_GIF_LENGTH);
        };
        if (splashImg.complete && splashImg.naturalWidth) startIntro();
        else {
            splashImg.addEventListener("load", startIntro, { once: true });
            splashImg.addEventListener("error", () => endIntro(300), { once: true });
        }
        /* Click or press a key to skip. */
        splash.addEventListener("click", () => endIntro(400));
        document.addEventListener("keydown", () => endIntro(400), { once: true });
        /* Never get stuck if the GIF never loads. */
        var safetyTimer = setTimeout(() => endIntro(), 15000);
    }

    /* --------------------------------------------------
       COLLABORATORS DROPDOWN
    -------------------------------------------------- */
    const collab = document.querySelector("#collab");
    const collabToggle = document.querySelector("#collabToggle");
    const collabMenu = document.querySelector("#collabMenu");
    if (collab && collabToggle && collabMenu) {
        if (COLLABORATORS.length) {
            COLLABORATORS.forEach(({ name, url }) => {
                const item = document.createElement("li");
                const link = document.createElement("a");
                link.href = url;
                link.target = "_blank";
                link.rel = "noopener";
                link.textContent = name;
                item.appendChild(link);
                collabMenu.appendChild(item);
            });
        } else {
            collabMenu.innerHTML = '<li class="collab-empty">Links coming soon</li>';
        }
        /* Line Collaborators up with the Milo logo: the tops
           of its capitals line up with the top of the "M", and
           it is as far from the right edge as the logo is from
           the left. */
        const logo = document.querySelector("#introGif");
        const LOGO_LEFT = 78 / 1920;      // logo's left edge inside the GIF
        const LOGO_TOP = 364 / 1080;      // top of the "M" inside the GIF
        const capCanvas = document.createElement("canvas").getContext("2d");
        const alignCollab = () => {
            if (!logo || !logo.offsetWidth) return;
            const r = logo.getBoundingClientRect();
            collab.style.right = (r.left + r.width * LOGO_LEFT) + "px";
            const logoTop = r.top + r.height * LOGO_TOP;
            const style = getComputedStyle(collabToggle);
            capCanvas.font = style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
            const capHeight = capCanvas.measureText("C").actualBoundingBoxAscent || parseFloat(style.fontSize) * 0.72;
            const probe = document.createElement("span");
            probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
            collabToggle.appendChild(probe);
            const offset = probe.getBoundingClientRect().top - collabToggle.getBoundingClientRect().top;
            probe.remove();
            collab.style.top = (logoTop - (offset - capHeight)) + "px";
        };
        alignCollab();
        window.addEventListener("resize", alignCollab);
        if (logo) logo.addEventListener("load", alignCollab);
        if (document.fonts) document.fonts.ready.then(alignCollab);
        const setCollab = open => {
            collabToggle.setAttribute("aria-expanded", String(open));
            collabMenu.hidden = !open;
        };
        collabToggle.addEventListener("click", event => {
            event.stopPropagation();
            setCollab(collabMenu.hidden);
        });
        document.addEventListener("click", event => {
            if (!collab.contains(event.target)) setCollab(false);
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") setCollab(false);
        });
    }

    /* --------------------------------------------------
       METALLIC SIGILISM VIEW
       Clicking on either chrome animation (on the rendered
       ribs, not the empty black around them) opens it.
    -------------------------------------------------- */
    const sigil = document.querySelector("#sigilView");
    const sigilTitle = sigil && sigil.querySelector(".sigil-title");
    const sigilBackdrop = document.querySelector("#sigilBackdrop");
    const chromeVideos = Array.from(document.querySelectorAll("#bottomAnimation video"));
    const galleryPageEl = document.querySelector("#galleryPage");
    const hitCanvas = document.createElement("canvas");
    const hitContext = hitCanvas.getContext("2d", { willReadFrequently: true });
    hitCanvas.width = 160;

    const onChrome = (x, y) => chromeVideos.some(video => {
        const r = video.getBoundingClientRect();
        if (x < r.left || x > r.right || y < r.top || y > r.bottom || !video.videoWidth) return false;
        hitCanvas.height = Math.round(160 * r.height / r.width) || 1;
        try {
            hitContext.drawImage(video, 0, 0, hitCanvas.width, hitCanvas.height);
            const px = Math.round((x - r.left) / r.width * hitCanvas.width);
            const py = Math.round((y - r.top) / r.height * hitCanvas.height);
            const data = hitContext.getImageData(Math.max(px - 3, 0), Math.max(py - 3, 0), 7, 7).data;
            for (let i = 0; i < data.length; i += 4) {
                if (data[i] + data[i + 1] + data[i + 2] > 150) return true;
            }
        } catch (error) {
            return true;
        }
        return false;
    });

    const fitSigilTitle = () => {
        if (!sigilTitle) return;
        sigilTitle.style.fontSize = "100px";
        const wanted = sigil.clientWidth * 0.94;
        const size = 100 * wanted / sigilTitle.getBoundingClientRect().width;
        sigilTitle.style.fontSize = Math.min(size, window.innerHeight * 0.3) + "px";
    };

    /* Opening: the right-hand animation freezes on its
       current frame and glides into the middle, shown whole.
       Closing: it glides back and carries on playing. */
    const sigilFrame = document.querySelector("#sigilFrame");
    const sigilStage = sigil && sigil.querySelector(".sigil-stage");
    const rightVideo = document.querySelector("#bottomAnimation .animation-right");
    const SIGIL_MOVE = reduceMotion ? 0 : 750;
    let sigilOpen = false;
    let sigilBusy = false;

    const centreRect = () => {
        const box = sigilStage.getBoundingClientRect();
        const ratio = rightVideo.videoWidth / rightVideo.videoHeight || 1696 / 860;
        let width = box.width;
        let height = width / ratio;
        if (height > box.height) { height = box.height; width = height * ratio; }
        return { left: box.left + (box.width - width) / 2, top: box.top + (box.height - height) / 2, width, height };
    };
    const placeFrame = rect => {
        sigilFrame.style.left = rect.left + "px";
        sigilFrame.style.top = rect.top + "px";
        sigilFrame.style.width = rect.width + "px";
        sigilFrame.style.height = rect.height + "px";
    };
    /* Animate from one rect to the frame's current place. */
    const glideFrom = (from, done) => {
        const to = sigilFrame.getBoundingClientRect();
        sigilFrame.style.transition = "none";
        sigilFrame.style.transform =
            "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) " +
            "scale(" + (from.width / to.width) + "," + (from.height / to.height) + ")";
        sigilFrame.getBoundingClientRect();
        sigilFrame.style.transition = "transform " + SIGIL_MOVE + "ms cubic-bezier(.65,0,.25,1)";
        sigilFrame.style.transform = "none";
        setTimeout(done, SIGIL_MOVE + 30);
    };

    const openSigil = () => {
        if (!sigil || !rightVideo || sigilOpen || sigilBusy || !rightVideo.videoWidth) return;
        sigilOpen = true;
        sigilBusy = true;
        rightVideo.pause();
        sigilFrame.width = rightVideo.videoWidth;
        sigilFrame.height = rightVideo.videoHeight;
        sigilFrame.getContext("2d").drawImage(rightVideo, 0, 0);
        const start = rightVideo.getBoundingClientRect();

        sigil.hidden = false;
        sigilBackdrop.hidden = false;
        sigilFrame.hidden = false;
        fitSigilTitle();
        if (document.fonts) document.fonts.ready.then(() => { if (sigilOpen) { fitSigilTitle(); if (!sigilBusy) placeFrame(centreRect()); } });
        placeFrame(centreRect());
        rightVideo.style.visibility = "hidden";
        glideFrom(start, () => { sigilBusy = false; });
        requestAnimationFrame(() => {
            sigil.classList.add("is-open");
            sigilBackdrop.classList.add("is-open");
        });
    };
    const closeSigil = () => {
        if (!sigilOpen || sigilBusy) return;
        sigilOpen = false;
        sigilBusy = true;
        sigil.classList.remove("is-open");
        sigilBackdrop.classList.remove("is-open");
        const centre = sigilFrame.getBoundingClientRect();
        placeFrame(rightVideo.getBoundingClientRect());
        glideFrom(centre, () => {
            rightVideo.style.visibility = "";
            if (!reduceMotion) rightVideo.play().catch(() => {});
            sigilFrame.hidden = true;
            sigil.hidden = true;
            sigilBackdrop.hidden = true;
            sigilBusy = false;
        });
    };

    if (sigil && galleryPageEl) {
        galleryPageEl.addEventListener("click", event => {
            if (artworkOpen || dragMoved) return;
            if (event.target.closest(".artPiece, #intro, #collab, a, button")) return;
            if (onChrome(event.clientX, event.clientY)) openSigil();
        });
        let hoverFrame = null;
        galleryPageEl.addEventListener("mousemove", event => {
            if (hoverFrame) return;
            hoverFrame = requestAnimationFrame(() => {
                hoverFrame = null;
                const overPiece = event.target.closest && event.target.closest(".artPiece, #intro, #collab");
                galleryPageEl.classList.toggle("over-sigil", !overPiece && onChrome(event.clientX, event.clientY));
            });
        });
        sigil.addEventListener("click", event => {
            if (event.target !== sigilTitle) closeSigil();
        });
        sigil.querySelector(".sigil-close").addEventListener("click", closeSigil);
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && sigilOpen) {
                event.stopImmediatePropagation();
                closeSigil();
            }
        }, true);
        window.addEventListener("resize", () => {
            if (!sigilOpen) return;
            fitSigilTitle();
            if (!sigilBusy) placeFrame(centreRect());
        });
    }

    /* --------------------------------------------------
       HOVER ANIMATIONS on the homepage artworks
    -------------------------------------------------- */
    artworks.forEach(piece => {
        const match = Array.from(piece.classList).join(" ").match(/\bart(\d+)\b/);
        const path = match && HOVER_ANIMATIONS[match[1]];
        const image = piece.querySelector("img");
        if (!path || !image || reduceMotion) return;
        const video = document.createElement("video");
        video.className = "hover-animation";
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.src = path;
        video.setAttribute("aria-hidden", "true");
        image.insertAdjacentElement("afterend", video);
        piece.addEventListener("mouseenter", () => {
            video.style.top = image.offsetTop + "px";
            video.style.left = image.offsetLeft + "px";
            video.style.width = image.offsetWidth + "px";
            video.style.height = image.offsetHeight + "px";
            video.play().then(() => video.classList.add("is-playing")).catch(() => {});
        });
        piece.addEventListener("mouseleave", () => {
            video.classList.remove("is-playing");
            setTimeout(() => { if (!video.classList.contains("is-playing")) { video.pause(); video.currentTime = 0; } }, 300);
        });
    });

    /* Play the chrome animations at ANIMATION_SPEED. */
    document.querySelectorAll("#bottomAnimation video").forEach(video => {
        video.defaultPlaybackRate = ANIMATION_SPEED;
        video.playbackRate = ANIMATION_SPEED;
        video.addEventListener("loadedmetadata", () => { video.playbackRate = ANIMATION_SPEED; });
    });

    /* Respect "reduce motion": show the animations still. */
    if (reduceMotion) {
        document.querySelectorAll("#bottomAnimation video").forEach(video => {
            video.removeAttribute("autoplay");
            video.pause();
        });
    }

    /* --------------------------------------------------
       WINDOW RESIZE
    -------------------------------------------------- */
    window.addEventListener("resize", () => {
        if (gallery) gallery.classList.remove("dragging");
        dragging = false;
        scheduleMasonryUpdate();
    });

    /* --------------------------------------------------
       HOMEPAGE REVEAL
       Waits until the logo and artworks are ready, then
       fades everything in together instead of piece by
       piece. Never waits longer than 2.5 seconds.
    -------------------------------------------------- */
    function whenReady(image) {
        return new Promise(resolve => {
            const done = () => {
                if (image.decode) image.decode().then(resolve, resolve);
                else resolve();
            };
            if (image.complete) done();
            else {
                image.addEventListener("load", done, { once: true });
                image.addEventListener("error", resolve, { once: true });
            }
        });
    }

    /* If a homepage thumbnail is missing, use the original. */
    artworks.forEach(piece => {
        const image = piece.querySelector("img");
        const artworkClass = Array.from(piece.classList).find(className => /^art\d+$/.test(className));
        if (!image || !artworkClass) return;
        const useFallback = () => {
            if (image.dataset.fallback) return;
            image.dataset.fallback = "1";
            loadWithFallback(image, imageCandidates(artworkClass, "none").slice(1));
        };
        if (image.complete && !image.naturalWidth) useFallback();
        else image.addEventListener("error", useFallback, { once: true });
    });

    const reveal = () => document.body.classList.remove("is-loading");
    const pageImages = [introGif, ...artworks.map(piece => piece.querySelector("img"))].filter(Boolean);
    Promise.race([
        Promise.all(pageImages.map(whenReady)),
        new Promise(resolve => setTimeout(resolve, 2500))
    ]).then(() => requestAnimationFrame(reveal));
});
