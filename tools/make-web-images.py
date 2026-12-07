# Makes the fast-loading copies in images/thumb/ and images/large/.
# Run from the site folder:  python3 tools/make-web-images.py .
# Needs Pillow:  pip install pillow
import sys, glob, os, re
from PIL import Image, ImageOps
root = sys.argv[1]
src = os.path.join(root, "images")
for d, size in (("thumb", 800), ("large", 2000)):
    os.makedirs(os.path.join(src, d), exist_ok=True)
for f in sorted(glob.glob(os.path.join(src, "*.jpg"))):
    name = os.path.basename(f)
    if not re.fullmatch(r"art\d+(-detail\d+)?\.jpg", name): continue
    try:
        im = Image.open(f); im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "LA", "P"):
            # Transparent areas become black to match the site background.
            im = im.convert("RGBA")
            bg = Image.new("RGB", im.size, (0, 0, 0))
            bg.paste(im, mask=im.getchannel("A"))
            im = bg
        else:
            im = im.convert("RGB")
    except Exception as e:
        print("skip", name, e); continue
    for d, box in (("thumb", (800, 1600)), ("large", (2000, 2000))):
        c = im.copy(); c.thumbnail(box, Image.LANCZOS)
        out = os.path.join(src, d, name)
        c.save(out, "JPEG", quality=82, progressive=True, optimize=True)
    print(name, im.size)
