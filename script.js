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
    1: [1, 2, 3, 4, 5, 6, 20, 21, 22],
    2: [1, 4, 8, 9, 10, 11, 12, 14, 17, 19, 22, 27, 29, 30, 31, 33, 34],
    3: [1, 2, 3, 4, 5],
    4: [1]
};

/* ======================================================
   EDIT HERE: FLIPBOOK ZINES
   The key is a detail image ("ARTWORK-DETAIL", as in
   DETAIL_INFO). Clicking that image opens the zine as a
   book you can flip through instead of a single photo.
   pages: how many pages.
   path:  the page images, numbered 01, 02, ...
          (e.g. images/zine/sewing-01.webp), each with a
          small "-pixel" copy used while a page turns.
   FLIP_TIME: how long one page turn takes, in ms.
   FLIP_FRAMES: how many still frames the turn is shown
          in (fewer = choppier, more like stop motion).
====================================================== */
const DETAIL_ZINES = {
    "2-27": { pages: 12, path: "images/zine/sewing-" },
    "2-34": { pages: 4, path: "images/zine/nhs-" }
};
const FLIP_TIME = 720;
const FLIP_FRAMES = 7;

/* ======================================================
   EDIT HERE: FOLDERS INSIDE A DETAIL PAGE
   An artwork listed here opens on its folders instead of
   one grid of images. Clicking a folder shows its images;
   "Back to folders" (or Escape) goes back.
   name:   the folder's name, shown under the logo.
   logo:   your folder logo, e.g. "images/folders/posters.png".
           A .gif works, and so does an .mp4 / .webm (it
           loops, muted). Leave "" to use the folder's first
           image as a stand-in cover.
   images: the detail image numbers (as in DETAIL_IMAGES),
           in the order they should appear.
   scroll: true = the folder is one long page you scroll
           down: one screen per piece, its title on top, its
           text (small) under the title, then the piece as
           large as fits. Pieces in it don't open when clicked
           (a zine still flips).
   photoOnly: true = clicking an image in this folder shows
           just the image, centred on the screen, with no
           title or description.
====================================================== */
const DETAIL_FOLDERS = {
    2: [
        { name: "Projects and Zines", logo: "", scroll: true, images: [27, 29, 8, 34] },
        { name: "Posters", logo: "", photoOnly: true, images: [1, 4, 9, 10, 11, 12, 14, 17, 19, 22, 30, 31, 33] }
    ]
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
    "1-1":  { title: "Dark Denim Flower Jeans", text: "Made from a hand-drafted pattern, with movement and comfort in mind. Dark, heavyweight denim with light silk pockets and fold-up hems." },
    "1-2":  { title: "Linen Floral Breath Shirt", text: "Double collar, bias tape hems, and lightweight linen, void of armholes, favoring a unique shoulder hem." },
    "1-3":  { title: "Garden Jeans", text: "Heavyweight jeans made from recycled blankets, featuring a custom key holder, and long inside hems. Picnic and outdoor pants are upcycled and feature painted back pockets and picnic tablecloth permanently pinned to the front." },
    "1-4":  { title: "Sewn, Painted, Bleached", text: "1st: Fully sewn and designed by me.\n2nd: Found, painted, and cropped.\n3rd: Bleached and cropped." },
    "1-5":  { title: "Dark Flower Cap", text: "Designed fully by me, intricate flower embroidery along the front hem, dark flowers covering the skull, fully lined with magnetic closure." },
    "1-6":  { title: "Headwear", text: "1st: An upcycled army cap using paint, metal, and an old quilt.\n2nd: British newsboy cap, made for utility, with a pocket and pen holder, made from patches.\n3rd: Skullcap with embroidery and nature motifs.\n4th: Beanie made from old recycled textiles.\n5th: Conductor hat with metal chain and drawstring closure." },
    "1-20": { title: "Recycled Monk", text: "1st: Quilt hoodie with rope waist drawstring.\n2nd: Hanging belt loop skirt with pleated, sharp-edged fabric." },
    "1-21": { title: "Masked Army Helmet", text: "Made from an old WW2 bag, with hidden zipper pocket, and removable mask, able to be attached to the front or back of the helmet." },
    "1-22": { title: "Denim Bonnet", text: "Denim exterior, with embroidered initials, and a silk lining." },

    "2-1":  { title: "Title", text: "" },
    "2-4":  { title: "Title", text: "" },
    "2-8":  { title: "Paranoid CD", text: "Drawing from themes of the album, reinventing the already existing cover by introducing more literal motifs from the album, as well as using typography and color emblematic of their first 4 albums' recognisable design choices." },
    "2-9":  { title: "Title", text: "" },
    "2-10": { title: "Title", text: "" },
    "2-11": { title: "Title", text: "" },
    "2-12": { title: "Title", text: "" },
    "2-14": { title: "Title", text: "" },
    "2-17": { title: "Title", text: "" },
    "2-19": { title: "Title", text: "" },
    "2-22": { title: "Title", text: "" },
    "2-27": { title: "Sewing Zine", text: "One year of sewing progress, outlining some of my favorite projects that highlight who I am as a designer." },
    "2-29": { title: "Smalls Jazz Club Promotion", text: "A poster advertising Smalls Jazz Club in Manhattan, using all original assets, designed purely in Illustrator, drawing colors and symbols from photos of the jazz club itself." },
    "2-30": { title: "Title", text: "" },
    "2-31": { title: "Title", text: "" },
    "2-33": { title: "Title", text: "" },
    "2-34": { title: "NHS Information Pamphlet", text: "" },

    "3-1":  { title: "Title", text: "" },
    "3-2":  { title: "Title", text: "" },
    "3-3":  { title: "Title", text: "" },
    "3-4":  { title: "Title", text: "" },
    "3-5":  { title: "Title", text: "" },

    "4-1":  { title: "Charcoal Still Life", text: "Made on 18x24 paper with charcoal, vine charcoal, eraser, and a smudge tool." }
};

/* ======================================================
   EDIT HERE: CLICK DOTS
   A few tiny whitish-grey pixels pop off the cursor
   wherever you click.
   count:    how many dots per click.
   size:     each dot's size, in pixels.
   distance: how far they fly, in pixels (each dot goes a
             random amount between half this and this).
   time:     how long they last, in ms (lower = quicker).
   colors:   picked at random for each dot.
   Set count to 0 to turn the effect off.
====================================================== */
const CLICK_DOTS = {
    count: 6,
    size: 2,
    distance: 16,
    time: 260,
    colors: ["#e6e6e6", "#cfcfcf", "#b8b8b8"]
};

/* ======================================================
   EDIT HERE: ANIMATION SPEED
   1 = normal speed, 0.7 = 30% slower, 0.5 = half speed.
====================================================== */
const ANIMATION_SPEED = 0.7;

/* ======================================================
   EDIT HERE: ABOUT ME FADE
   How long About me takes to fade in and out, in seconds.
   The logo, Cohort and the four artworks fade out
   at the same speed.
====================================================== */
const ABOUT_FADE = 0.8;

/* ======================================================
   EDIT HERE: COLLABORATORS (the "Cohort" dropdown, top right)
   One line per link, for example:
   { name: "Friend Name", url: "https://their-site.com" },
====================================================== */
/* ======================================================
   EDIT HERE: ABOUT ME (opens from "About me", top right)
   name:  the words of the heading. Words listed in
          greyWords are shown in light grey.
   text:  the paragraph. Leave a blank line between
          paragraphs if you add more.
   links: the buttons under the text. Put the address
          between the quotes ("mailto:you@example.com" for
          email). A link left empty shows but can't be clicked.
          A link with "dropdown" instead of "href" opens a
          small list under it when clicked (Contact shows the
          email address; clicking the address copies it and
          "Copied to clipboard" flashes in the top left).
   The drawing is images/about-drawing.webp.
====================================================== */
const ABOUT_ME = {
    name: "Milo Szenher Raimes",
    greyWords: ["Szenher"],
    text: `New York-based with backgrounds in graphic design, sculpture, and textiles. Practice combines playful design with dark grunge aesthetics, branching into abstract and imaginary concepts. Combining this with an ongoing interest in 3D rendering, VFX, and printmaking, projects are ever-evolving and take many turns away from other traditional physical/digital media.`,
    links: [
        { label: "Contact", dropdown: "milosraimes@gmail.com" },
        { label: "Instagram", href: "https://www.instagram.com/fresh_jeedy_weedies/" },
        { label: "Resume", href: "" }
    ]
};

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

    /* --------------------------------------------------
       COPY TO CLIPBOARD
       copyText() copies a piece of text; flashCopied()
       flashes "Copied to clipboard" in the top left in the
       pixel font, then fades it out.
    -------------------------------------------------- */
    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(() => copyTextOldWay(text));
        }
        return Promise.resolve(copyTextOldWay(text));
    }
    function copyTextOldWay(text) {
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try { document.execCommand("copy"); } catch (error) { /* nothing more to try */ }
        field.remove();
    }
    const copiedNote = document.createElement("div");
    copiedNote.id = "copiedNote";
    copiedNote.setAttribute("role", "status");
    copiedNote.textContent = "Copied to clipboard";
    document.body.appendChild(copiedNote);
    function flashCopied() {
        copiedNote.classList.remove("show");
        void copiedNote.offsetWidth;
        copiedNote.classList.add("show");
        clearTimeout(flashCopied.timer);
        flashCopied.timer = setTimeout(() => copiedNote.classList.remove("show"), 1400);
    }
    copiedNote.addEventListener("animationend", () => copiedNote.classList.remove("show"));

    /* --------------------------------------------------
       CLICK DOTS (CLICK_DOTS)
       On every click or tap, a few tiny square dots shoot
       out from the pointer and fade away.
    -------------------------------------------------- */
    const clickDotLayer = document.createElement("div");
    clickDotLayer.id = "clickDots";
    clickDotLayer.setAttribute("aria-hidden", "true");
    document.body.appendChild(clickDotLayer);

    document.addEventListener("pointerdown", event => {
        if (reduceMotion || !CLICK_DOTS.count || !clickDotLayer.animate) return;
        for (let i = 0; i < CLICK_DOTS.count; i += 1) {
            const dot = document.createElement("span");
            dot.className = "click-dot";
            dot.style.left = event.clientX + "px";
            dot.style.top = event.clientY + "px";
            dot.style.width = dot.style.height = CLICK_DOTS.size + "px";
            dot.style.background = CLICK_DOTS.colors[Math.floor(Math.random() * CLICK_DOTS.colors.length)];
            clickDotLayer.appendChild(dot);

            /* Spread evenly around the pointer, with a little
               randomness so no two clicks look the same. */
            const angle = (i / CLICK_DOTS.count) * Math.PI * 2 + Math.random() * 0.8;
            const reach = CLICK_DOTS.distance * (0.5 + Math.random() * 0.5);
            const x = Math.round(Math.cos(angle) * reach);
            const y = Math.round(Math.sin(angle) * reach);
            dot.animate([
                { transform: "translate(-50%, -50%)", opacity: 1 },
                { transform: `translate(calc(-50% + ${x * 0.7}px), calc(-50% + ${y * 0.7}px))`, opacity: 1, offset: 0.45 },
                { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`, opacity: 0 }
            ], { duration: CLICK_DOTS.time, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => dot.remove();
        }
    }, { passive: true });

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

    /* --------------------------------------------------
       FLIPBOOK ZINE (DETAIL_ZINES)
       Cover alone on the right, then two-page spreads,
       then the back cover alone on the left. Click the
       right page (or press the right arrow) for the next
       page, the left page (or left arrow) to go back.
       A page turn is shown in a few still frames, like
       stop motion, and the pages are slightly pixelated
       while it turns.
    -------------------------------------------------- */
    /* Each zine gets its own flipbook, so several can be on
       one page (e.g. the Projects and Zines folder).
       createZine() makes one; .open(key) loads a zine from
       DETAIL_ZINES into it, .close() empties it. */
    const ZINE_EDGE_COLOURS = ["#d8d3c9", "#8e8a81"];
    function createZine() {
        const zine = document.createElement("div");
        zine.className = "zine";
        zine.hidden = true;
        const zineBook = document.createElement("div");
        zineBook.className = "zine-book";
        const makePage = className => {
            const page = document.createElement("img");
            page.className = className;
            page.alt = "";
            page.draggable = false;
            return page;
        };
        const zineLeft = makePage("zine-page zine-left");
        const zineRight = makePage("zine-page zine-right");
        const zineLeaf = document.createElement("div");
        zineLeaf.className = "zine-leaf";
        const zineFront = makePage("zine-face zine-front");
        const zineBack = makePage("zine-face zine-back");
        zineLeaf.append(zineFront, zineBack);
        zineBook.append(zineLeft, zineRight, zineLeaf);
        const makeArrow = (text, label, direction) => {
            const arrow = document.createElement("button");
            arrow.type = "button";
            arrow.className = "zine-arrow";
            arrow.textContent = text;
            arrow.setAttribute("aria-label", label);
            arrow.addEventListener("click", event => {
                event.stopPropagation();
                flipZine(direction);
            });
            return arrow;
        };
        const zinePrev = makeArrow("<---", "Previous page", -1);
        const zineNext = makeArrow("--->", "Next page", 1);
        zinePrev.classList.add("zine-prev");
        zineNext.classList.add("zine-next");
        zine.append(zinePrev, zineBook, zineNext);

        let zineInfo = null;
        let zineSpread = 0;   /* 0 = cover; the last one is the back cover */
        let zineBusy = false;
        let zineTimer = null;
        const zinePreloaded = new Set();

        const zineSrc = (n, pixel) => n && zineInfo
            ? `${zineInfo.path}${String(n).padStart(2, "0")}${pixel ? "-pixel" : ""}.webp`
            : "";
        const zineLastSpread = () => Math.floor(zineInfo.pages / 2);
        /* Pages showing on a spread: [left, right]; 0 = none. */
        const zinePagesOf = spread => {
            const left = spread === 0 ? 0 : spread * 2;
            const right = spread * 2 + 1 <= zineInfo.pages ? spread * 2 + 1 : 0;
            return [left, right];
        };
        const setPage = (img, n, pixel) => {
            img.style.visibility = n ? "visible" : "hidden";
            const src = zineSrc(n, pixel);
            if (src && img.getAttribute("src") !== src) img.src = src;
        };
        const zinePreload = () => {
            for (let n = 1; n <= zineInfo.pages; n += 1) {
                [true, false].forEach(pixel => {
                    const src = zineSrc(n, pixel);
                    if (zinePreloaded.has(src)) return;
                    zinePreloaded.add(src);
                    const img = new Image();
                    img.src = src;
                });
            }
        };
        /* The book slides so that a closed cover sits in the
           middle, and opens out to a centred spread. */
        const zineSetPosition = spread => {
            const [, right] = zinePagesOf(spread);
            zineBook.classList.toggle("is-cover", spread === 0);
            zineBook.classList.toggle("is-back", spread === zineLastSpread() && !right);
        };
        /* The pages underneath poke out very slightly at the
           outer edges: one thin edge for every two sheets left
           on that side, at most 3px. */
        const zineEdges = (img, sheets, direction) => {
            const layers = Math.min(3, Math.ceil(sheets / 2));
            const shadows = [];
            for (let k = 1; k <= layers; k += 1) {
                shadows.push(`${direction * k}px ${k}px 0 0 ${ZINE_EDGE_COLOURS[(k - 1) % 2]}`);
            }
            img.style.boxShadow = shadows.join(", ") || "none";
        };
        const zineShowSpread = () => {
            const [left, right] = zinePagesOf(zineSpread);
            setPage(zineLeft, left, false);
            setPage(zineRight, right, false);
            zineEdges(zineLeft, left ? zineSpread - 1 : 0, -1);
            zineEdges(zineRight, right ? zineLastSpread() - zineSpread - 1 : 0, 1);
            zineLeaf.hidden = true;
            zineSetPosition(zineSpread);
            zinePrev.disabled = zineSpread === 0;
            zineNext.disabled = zineSpread === zineLastSpread();
        };

        function openZine(key) {
            zineInfo = DETAIL_ZINES[key];
            zineSpread = 0;
            zineBusy = false;
            if (zineTimer) clearTimeout(zineTimer);
            zineLeaf.classList.remove("turn-forward", "turn-back");
            zineBook.classList.remove("flipping");
            zineBook.style.setProperty("--flip-time", FLIP_TIME + "ms");
            zineBook.style.setProperty("--flip-frames", FLIP_FRAMES);
            zinePreload();
            zineShowSpread();
            zine.hidden = false;
        }

        function closeZine() {
            if (zineTimer) clearTimeout(zineTimer);
            zineTimer = null;
            zineBusy = false;
            zineInfo = null;
            zine.hidden = true;
        }

        function flipZine(direction) {
            if (!zineInfo || zineBusy) return;
            const target = zineSpread + direction;
            if (target < 0 || target > zineLastSpread()) return;
            const [curLeft, curRight] = zinePagesOf(zineSpread);
            const [newLeft, newRight] = zinePagesOf(target);

            if (reduceMotion) {
                zineSpread = target;
                zineShowSpread();
                return;
            }

            zineBusy = true;
            zineBook.classList.add("flipping");
            /* The turning page, and what stays under it,
               shown pixelated while it turns. */
            if (direction > 0) {
                setPage(zineLeft, curLeft, true);
                setPage(zineRight, newRight, true);
                setPage(zineFront, curRight, true);
                setPage(zineBack, newLeft, true);
            } else {
                setPage(zineLeft, newLeft, true);
                setPage(zineRight, curRight, true);
                setPage(zineFront, newRight, true);
                setPage(zineBack, curLeft, true);
            }
            zineSetPosition(target);
            zineLeaf.hidden = false;
            zineLeaf.classList.remove("turn-forward", "turn-back");
            void zineLeaf.offsetWidth;
            zineLeaf.classList.add(direction > 0 ? "turn-forward" : "turn-back");

            zineTimer = setTimeout(() => {
                zineTimer = null;
                zineLeaf.classList.remove("turn-forward", "turn-back");
                zineBook.classList.remove("flipping");
                zineSpread = target;
                zineShowSpread();
                zineBusy = false;
            }, FLIP_TIME);
        }

        /* Clicks on the book turn pages; clicks beside it
           close the zine like any other photo. */
        zine.addEventListener("click", event => {
            const box = zineBook.getBoundingClientRect();
            if (event.clientX < box.left || event.clientX > box.right ||
                event.clientY < box.top || event.clientY > box.bottom) return;
            event.stopPropagation();
            flipZine(event.clientX > box.left + box.width / 2 ? 1 : -1);
        });

        return {
            el: zine,
            book: zineBook,
            open: openZine,
            close: closeZine,
            flip: flipZine,
            isOpen: () => Boolean(zineInfo)
        };
    }

    /* The flipbook used in the photo view. */
    const focusZine = createZine();
    focusView.appendChild(focusZine.el);
    /* Flipbooks on a scrolling folder page (one per zine). */
    let scrollZines = [];

    function openZine(key) {
        focusZine.open(key);
        focusImage.hidden = true;
    }

    function closeZine() {
        focusZine.close();
        focusImage.hidden = false;
    }

    /* Close every zine, and take the scrolling folder's
       flipbooks away. */
    function parkZine() {
        closeZine();
        scrollZines.forEach(z => { z.close(); z.el.remove(); });
        scrollZines = [];
    }

    /* Arrow keys turn the open photo's zine, or on a
       scrolling folder page the zine nearest the middle of
       the screen. */
    document.addEventListener("keydown", event => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        let target = null;
        if (focusOpen && focusZine.isOpen()) {
            target = focusZine;
        } else {
            const middle = window.innerHeight / 2;
            let best = Infinity;
            scrollZines.forEach(z => {
                if (!z.isOpen() || !rightColumn.contains(z.el)) return;
                const box = z.book.getBoundingClientRect();
                if (box.bottom < 0 || box.top > window.innerHeight) return;
                const distance = Math.abs((box.top + box.bottom) / 2 - middle);
                if (distance < best) { best = distance; target = z; }
            });
        }
        if (!target) return;
        event.preventDefault();
        target.flip(event.key === "ArrowRight" ? 1 : -1);
    });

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
       OPEN PHOTO TEXT: the photo's big title sits in the
       middle of the left side, lined up with the logo,
       with its text underneath.
    -------------------------------------------------- */
    function placeFocusInfo() {
        ["top", "left", "width", "margin-top"].forEach(name => focusInfo.style.removeProperty(name));
        focusDescription.style.removeProperty("max-height");
        if (!focusOpen || getComputedStyle(focusInfo).position !== "absolute") return;
        const parentRect = (focusInfo.offsetParent || detailLayout).getBoundingClientRect();
        const logoRect = logoImage.getBoundingClientRect();
        const left = logoRect.left + logoRect.width * (78 / 1920);
        const imageLeft = (focusZine.isOpen() ? focusZine.book : focusImage).getBoundingClientRect().left || window.innerWidth / 2;
        const columnRight = document.querySelector("#leftColumn").getBoundingClientRect().right;
        const right = Math.min(imageLeft - 40, columnRight - 24);
        focusInfo.style.setProperty("left", (left - parentRect.left) + "px", "important");
        focusInfo.style.setProperty("width", Math.max(right - left, 200) + "px", "important");
        /* Long titles: shrink until every word fits, and keep
           the title to at most three lines. */
        focusTitle.style.removeProperty("font-size");
        let size = parseFloat(getComputedStyle(focusTitle).fontSize);
        const lineLimit = size * 3.2;
        while (size > 28 && (focusTitle.scrollWidth > focusTitle.clientWidth + 1 ||
               focusTitle.getBoundingClientRect().height > lineLimit)) {
            size -= 4;
            focusTitle.style.setProperty("font-size", size + "px", "important");
        }
        /* Title starts a quarter of the way down the screen,
           with the text the usual distance below it. */
        const top = window.innerHeight * 0.25 - parentRect.top;
        focusInfo.style.setProperty("top", top + "px", "important");
        const textTop = focusDescription.getBoundingClientRect().top;
        focusDescription.style.maxHeight = Math.max(window.innerHeight - textTop - 40, 120) + "px";
    }
    window.addEventListener("resize", placeFocusInfo);
    focusImage.addEventListener("load", placeFocusInfo);
    if (document.fonts) document.fonts.ready.then(placeFocusInfo);

    function openFocus(gridImage) {
        const key = gridImage.dataset.detailKey;
        const info = DETAIL_INFO[key] || {};

        /* The photo's own title (DETAIL_INFO), big, with its
           text underneath. The logo stays in place. */
        const photoOnly = Boolean(currentFolder && currentFolder.photoOnly);
        detailPage.classList.toggle("photo-only", photoOnly);
        focusTitle.textContent = photoOnly ? "" : (info.title || "");
        focusTitle.hidden = !focusTitle.textContent;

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
        if (DETAIL_ZINES[key]) openZine(key);
        else closeZine();

        focusOpen = true;
        detailPage.classList.add("focused");
        typeText(photoOnly ? "" : (info.text || ""));
        focusView.focus({ preventScroll: true });
        detailPage.scrollTop = 0;
        placeFocusInfo();
    }

    function closeFocus() {
        if (!focusOpen) return;
        focusOpen = false;
        detailPage.classList.remove("focused", "photo-only");
        closeZine();
        typeText("");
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
    function buildDetailGrid(artworkNumber, onlyNumbers) {
        const token = ++loadToken;
        const numbers = onlyNumbers || DETAIL_IMAGES[artworkNumber] || [];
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
       FOLDERS (DETAIL_FOLDERS)
    -------------------------------------------------- */
    let folderArtwork = null; /* artwork whose folders are showing */
    let folderOpen = false;   /* inside one of its folders */
    let currentFolder = null; /* the folder that is open */

    function showFolders(artworkNumber) {
        loadToken += 1;
        folderArtwork = artworkNumber;
        folderOpen = false;
        currentFolder = null;
        parkZine();
        rightColumn.classList.remove("scroll-folder");
        rightColumn.innerHTML = "";
        rightColumn.scrollTop = 0;
        rightColumn.classList.add("show-folders");

        DETAIL_FOLDERS[artworkNumber].forEach(folder => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "detail-folder";
            button.setAttribute("aria-label", folder.name);

            const cover = document.createElement("div");
            cover.className = "detail-folder-logo";
            if (folder.logo && /\.(mp4|webm)$/i.test(folder.logo)) {
                const video = document.createElement("video");
                video.src = folder.logo;
                video.muted = true;
                video.loop = true;
                video.autoplay = true;
                video.playsInline = true;
                cover.appendChild(video);
            } else {
                const image = document.createElement("img");
                image.alt = "";
                image.decoding = "async";
                if (folder.logo) {
                    image.src = folder.logo;
                } else if (folder.images.length) {
                    cover.classList.add("stand-in");
                    loadWithFallback(image, imageCandidates(`art${artworkNumber}-detail${folder.images[0]}`, "thumb"), () => {});
                }
                cover.appendChild(image);
            }

            const label = document.createElement("span");
            label.className = "detail-folder-name";
            label.textContent = folder.name;

            button.append(cover, label);
            button.addEventListener("click", event => {
                event.stopPropagation();
                openFolder(artworkNumber, folder);
            });
            rightColumn.appendChild(button);
        });
    }

    function openFolder(artworkNumber, folder) {
        folderOpen = true;
        currentFolder = folder;
        parkZine();
        rightColumn.classList.remove("show-folders");
        rightColumn.innerHTML = "";
        rightColumn.scrollTop = 0;
        detailPage.scrollTop = 0;
        if (folder.scroll) {
            buildScrollFolder(artworkNumber, folder);
            return;
        }

        const back = document.createElement("button");
        back.type = "button";
        back.className = "folder-back";
        back.textContent = "Back to folders";
        back.addEventListener("click", event => {
            event.stopPropagation();
            showFolders(artworkNumber);
        });
        rightColumn.appendChild(back);

        buildDetailGrid(artworkNumber, folder.images);
    }

    /* A folder you scroll through: one section per piece,
       its title on top with a small description under it,
       then the piece as large as fits. Nothing opens on click. */
    function buildScrollFolder(artworkNumber, folder) {
        loadToken += 1;
        rightColumn.classList.add("scroll-folder");

        folder.images.forEach((detailNumber, index) => {
            const key = `${artworkNumber}-${detailNumber}`;
            const info = DETAIL_INFO[key] || {};
            const section = document.createElement("section");
            section.className = "scroll-piece";

            if (index === 0) {
                const back = document.createElement("button");
                back.type = "button";
                back.className = "folder-back scroll-back";
                back.textContent = "Back to folders";
                back.addEventListener("click", event => {
                    event.stopPropagation();
                    showFolders(artworkNumber);
                });
                section.appendChild(back);
            }

            const title = document.createElement("h3");
            title.className = "scroll-title";
            title.textContent = info.title || "";

            const work = document.createElement("div");
            work.className = "scroll-work";
            if (DETAIL_ZINES[key]) {
                const scrollZine = createZine();
                scrollZines.push(scrollZine);
                work.appendChild(scrollZine.el);
                scrollZine.open(key);
            } else {
                const image = document.createElement("img");
                image.alt = info.title || "";
                image.decoding = "async";
                image.draggable = false;
                loadWithFallback(image, imageCandidates(`art${artworkNumber}-detail${detailNumber}`, "large"), () => {});
                work.appendChild(image);
            }

            const text = document.createElement("p");
            text.className = "scroll-description";
            text.textContent = info.text || "";

            section.append(title, text, work);
            rightColumn.appendChild(section);
        });

        /* Start the panel at the very top of the screen. */
        rightColumn.style.setProperty("--scroll-folder-top", "0px");
        requestAnimationFrame(() => {
            const top = rightColumn.getBoundingClientRect().top - detailPage.getBoundingClientRect().top + detailPage.scrollTop;
            rightColumn.style.setProperty("--scroll-folder-top", Math.max(0, top) + "px");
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
        parkZine();
        rightColumn.innerHTML = "";
        rightColumn.scrollTop = 0;
        rightColumn.classList.remove("show-folders", "scroll-folder");
        folderArtwork = null;
        folderOpen = false;
        currentFolder = null;

        if (artworkNumber && DETAIL_FOLDERS[artworkNumber]) showFolders(artworkNumber);
        else if (artworkNumber) buildDetailGrid(artworkNumber);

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
        parkZine();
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
            if (artworkOpen && folderOpen && folderArtwork) {
                showFolders(folderArtwork);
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
        /* Line Cohort up with the Milo logo: the tops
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
        /* About me text */
        const aboutToggle = document.querySelector("#aboutToggle");
        const aboutPanel = document.querySelector("#aboutPanel");
        let fitAboutName = () => {};
        if (aboutPanel) {
            const card = document.createElement("div");
            card.className = "about-card";

            const drawing = document.createElement("img");
            drawing.className = "about-drawing";
            drawing.src = "images/about-drawing.webp";
            drawing.alt = "";

            const body = document.createElement("div");
            body.className = "about-body";

            const name = document.createElement("h2");
            name.className = "about-name";
            ABOUT_ME.name.trim().split(/\s+/).forEach((word, i) => {
                if (i) name.appendChild(document.createTextNode(" "));
                const span = document.createElement("span");
                span.textContent = word;
                if (ABOUT_ME.greyWords.includes(word)) span.className = "about-grey";
                name.appendChild(span);
            });

            const text = document.createElement("div");
            text.className = "about-text";
            ABOUT_ME.text.trim().split(/\n\s*\n/).forEach(paragraph => {
                const p = document.createElement("p");
                p.textContent = paragraph.trim();
                text.appendChild(p);
            });

            const links = document.createElement("div");
            links.className = "about-links";
            ABOUT_ME.links.forEach(({ label, href, dropdown }) => {
                if (dropdown) {
                    /* Contact: click to show the email address
                       under it; click again to hide it. */
                    const wrap = document.createElement("span");
                    wrap.className = "about-link-drop";
                    const toggle = document.createElement("a");
                    toggle.textContent = label;
                    toggle.href = "#";
                    toggle.setAttribute("role", "button");
                    toggle.setAttribute("aria-expanded", "false");
                    const list = document.createElement("span");
                    list.className = "about-dropdown";
                    list.hidden = true;
                    const mail = document.createElement("a");
                    mail.textContent = dropdown;
                    mail.href = "mailto:" + dropdown;
                    mail.title = "Copy to clipboard";
                    /* Clicking the address copies it instead of
                       opening an email app. */
                    mail.addEventListener("click", event => {
                        event.preventDefault();
                        copyText(dropdown).then(() => flashCopied());
                    });
                    list.appendChild(mail);
                    toggle.addEventListener("click", event => {
                        event.preventDefault();
                        list.hidden = !list.hidden;
                        toggle.setAttribute("aria-expanded", String(!list.hidden));
                        if (aboutPanel.classList.contains("open")) moveChromeForAbout(true);
                    });
                    wrap.append(toggle, list);
                    links.appendChild(wrap);
                    return;
                }
                const a = document.createElement("a");
                a.textContent = label;
                if (href) {
                    a.href = href;
                    if (!href.startsWith("mailto:")) {
                        a.target = "_blank";
                        a.rel = "noopener";
                    }
                }
                links.appendChild(a);
            });

            body.append(name, text, links);
            card.append(drawing, body);
            aboutPanel.appendChild(card);
            /* Sit under the bottom animations, over the artworks. */
            const galleryPageForAbout = document.querySelector("#galleryPage");
            if (galleryPageForAbout) galleryPageForAbout.appendChild(aboutPanel);

            /* The name stretches to the width of the paragraph,
               as in the design. */
            fitAboutName = () => {
                if (!aboutPanel.classList.contains("open")) return;
                /* Start the card just below the logo and menu. */
                const headerBottom = Math.max(
                    logo ? logo.getBoundingClientRect().top + logo.getBoundingClientRect().height * 805 / 1080 : 0,
                    collab.getBoundingClientRect().bottom
                );
                aboutPanel.style.setProperty("--about-top", Math.round(headerBottom + 16) + "px");
                name.style.fontSize = "";
                const target = text.clientWidth;
                const natural = name.scrollWidth;
                if (target && natural) {
                    const size = parseFloat(getComputedStyle(name).fontSize);
                    name.style.fontSize = (size * target / natural) + "px";
                }
            };
            window.addEventListener("resize", fitAboutName);
            if (document.fonts) document.fonts.ready.then(fitAboutName);
        }
        /* One dropdown open at a time. */
        const menus = [[aboutToggle, aboutPanel], [collabToggle, collabMenu]].filter(([t, m]) => t && m);
        document.documentElement.style.setProperty("--about-fade", ABOUT_FADE + "s");

        /* While About me is open, the bottom-right animation
           slides down and to the right, just far enough that the
           chrome doesn't cover any of the text.
           CHROME_TOP_EDGE: where the top of the chrome is in each
           of 40 columns across the video, as a fraction of its
           height, taken from every frame of bottom-animation.mp4. */
        const CHROME_TOP_EDGE = [0.549, 0.519, 0.488, 0.438, 0.383, 0.333, 0.278, 0.235, 0.191, 0.154, 0.117, 0.086, 0.062, 0.043, 0.025, 0.012, 0.006, 0, 0, 0, 0.006, 0.019, 0.031, 0.043, 0.068, 0.086, 0.111, 0.136, 0.123, 0.111, 0.105, 0.099, 0.093, 0.086, 0.08, 0.08, 0.08, 0.08, 0.086, 0.093];
        const CHROME_GAP = 14; /* space kept between chrome and text, px */
        const bottomAnimationEl = document.querySelector("#bottomAnimation");
        const chromeRight = document.querySelector("#bottomAnimation .animation-right");
        let chromeShift = { x: 0, y: 0 };
        const moveChromeForAbout = open => {
            if (!bottomAnimationEl || !chromeRight) return;
            let shift = { x: 0, y: 0 };
            if (open && aboutPanel) {
                const box = chromeRight.getBoundingClientRect();
                const v = { left: box.left - chromeShift.x, top: box.top - chromeShift.y, width: box.width, height: box.height };
                const card = aboutPanel.querySelector(".about-card").getBoundingClientRect();
                const words = Array.from(aboutPanel.querySelectorAll(".about-name, .about-text p, .about-links a"))
                    .map(el => el.getBoundingClientRect())
                    .filter(r => r.width && r.bottom > card.top && r.top < card.bottom);
                const columnWidth = v.width / CHROME_TOP_EDGE.length;
                const clear = (dx, dy) => words.every(r => CHROME_TOP_EDGE.every((edge, i) => {
                    const left = v.left + dx + i * columnWidth;
                    if (left + columnWidth < r.left - CHROME_GAP || left > r.right + CHROME_GAP) return true;
                    return v.top + dy + edge * v.height >= Math.min(r.bottom, card.bottom) + CHROME_GAP;
                }));
                for (let dy = 0; dy <= window.innerHeight; dy += 4) {
                    if (clear(dy * 0.6, dy)) { shift = { x: dy * 0.6, y: dy }; break; }
                }
            }
            chromeShift = shift;
            bottomAnimationEl.style.setProperty("--about-chrome-x", shift.x + "px");
            bottomAnimationEl.style.setProperty("--about-chrome-y", shift.y + "px");
        };
        window.addEventListener("resize", () => {
            if (aboutPanel && aboutPanel.classList.contains("open")) moveChromeForAbout(true);
        });

        const isOpen = menu => menu === aboutPanel ? menu.classList.contains("open") : !menu.hidden;
        const setMenu = (toggle, open) => {
            menus.forEach(([t, m]) => {
                const isThis = t === toggle && open;
                t.setAttribute("aria-expanded", String(isThis));
                if (m === aboutPanel) {
                    m.classList.toggle("open", isThis);
                    m.setAttribute("aria-hidden", String(!isThis));
                    document.body.classList.toggle("about-open", isThis);
                } else {
                    m.hidden = !isThis;
                }
            });
            fitAboutName();
            moveChromeForAbout(Boolean(aboutPanel && aboutPanel.classList.contains("open")));
        };
        menus.forEach(([toggle, menu]) => {
            toggle.addEventListener("click", event => {
                event.stopPropagation();
                setMenu(toggle, !isOpen(menu));
            });
        });
        document.addEventListener("click", event => {
            if (collab.contains(event.target)) return;
            if (aboutPanel && aboutPanel.querySelector(".about-card").contains(event.target)) return;
            /* A click outside About me only closes it, so it does
               not also open whatever is underneath. */
            if (aboutPanel && aboutPanel.classList.contains("open")) {
                event.preventDefault();
                event.stopPropagation();
            }
            setMenu(null, false);
        }, true);
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") setMenu(null, false);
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
            if (artworkOpen || dragMoved || document.body.classList.contains("about-open")) return;
            if (event.target.closest(".artPiece, #intro, #collab, #aboutPanel, a, button")) return;
            if (onChrome(event.clientX, event.clientY)) openSigil();
        });
        let hoverFrame = null;
        galleryPageEl.addEventListener("mousemove", event => {
            if (hoverFrame) return;
            hoverFrame = requestAnimationFrame(() => {
                hoverFrame = null;
                const overPiece = document.body.classList.contains("about-open") ||
                    (event.target.closest && event.target.closest(".artPiece, #intro, #collab"));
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
