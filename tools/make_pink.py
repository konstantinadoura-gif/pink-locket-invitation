# Ροζ εκδοχή των γραφικών του Rose & Lily για το Pink Locket:
#  - lining.webp   : επένδυση φακέλου baby pink (αντί για μπορντό), από τα ανάγλυφα κλαδιά του φακέλου
#  - bg-roses.webp : περγαμηνή φόντου με τα τριαντάφυλλα βαμμένα ροζ
#  - bud / budleaf / petal1 / petal2 / rosehead : ροζ κομμάτια για το φόντο
# Χρειάζεται: pip install pillow numpy opencv-python-headless
from PIL import Image
import numpy as np, cv2

RL = r"C:/Users/konst/OneDrive/Desktop/games/wedding-rose-lily/img/"
OUT = r"C:/Users/konst/OneDrive/Desktop/games/wedding-pink-locket/img/"


def pinkify(im):
    """Κόκκινα/μπορντό → baby pink. Πράσινα φύλλα, ιβουάρ και χρυσά μένουν ίδια."""
    rgba = im.convert("RGBA")
    a = np.asarray(rgba).astype(np.float32)
    rgb = a[..., :3].astype(np.uint8)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV_FULL).astype(np.float32)   # H 0-255
    h, s, v = hsv[..., 0], hsv[..., 1] / 255, hsv[..., 2] / 255
    hd = h * 360 / 256
    red = ((hd < 22) | (hd > 330))
    w = np.clip((s - 0.12) / 0.25, 0, 1) * red                         # πόσο «κόκκινο» είναι
    # baby pink: απαλός κορεσμός, πολύ πιο φωτεινό, απόχρωση ~350°
    ns = s * 0.42
    nv = 0.60 + 0.40 * np.power(v, 0.75)
    nh = np.full_like(hd, 348.0)
    out_hsv = np.stack([nh * 256 / 360, ns * 255, nv * 255], -1).clip(0, 255).astype(np.uint8)
    pink = cv2.cvtColor(out_hsv, cv2.COLOR_HSV2RGB_FULL).astype(np.float32)
    res = a.copy()
    res[..., :3] = a[..., :3] * (1 - w[..., None]) + pink * w[..., None]
    return Image.fromarray(res.clip(0, 255).astype(np.uint8), "RGBA")


bg = pinkify(Image.open(RL + "parchment.webp")).convert("RGB")
bg.save(OUT + "bg-roses.webp", quality=80)
for n in ["bud", "budleaf", "petal1", "petal2", "rosehead"]:
    pinkify(Image.open(RL + n + ".webp")).save(OUT + n + ".webp", quality=86)

# επένδυση: ίδιο μοτίβο με το Rose & Lily (ανάγλυφα κλαδιά), σε baby pink
lin = np.asarray(Image.open(RL + "lining.webp").convert("RGB")).astype(np.float32)
L = lin.mean(-1)
L = (L - np.percentile(L, 1)) / (np.percentile(L, 99.5) - np.percentile(L, 1) + 1e-6)
L = np.clip(L, 0, 1)
lo = np.array([226, 168, 182]); hi = np.array([250, 222, 228])
Image.fromarray((lo + (hi - lo) * L[..., None]).astype(np.uint8)).save(OUT + "lining.webp", quality=84)
print("done")

# σφραγίδα: ροζ κερί (λίγο πιο βαθύ από το baby pink για να ξεχωρίζει το χρυσό κρίνο)
def pink_wax(im, box=None):
    rgba = im.convert("RGBA"); a = np.asarray(rgba).astype(np.float32)
    hsv = cv2.cvtColor(a[..., :3].astype(np.uint8), cv2.COLOR_RGB2HSV_FULL).astype(np.float32)
    hd = hsv[..., 0] * 360 / 256; s = hsv[..., 1] / 255; v = hsv[..., 2] / 255
    w = np.clip((s - 0.25) / 0.2, 0, 1) * ((hd < 20) | (hd > 330))
    if box is not None:
        m = np.zeros_like(w); x0, y0, x1, y1 = box; m[y0:y1, x0:x1] = 1; w = w * m
    out = np.stack([np.full_like(hd, 346) * 256 / 360, np.clip(s * 0.55, 0, 1) * 255, (0.50 + 0.50 * np.power(v, 0.8)) * 255], -1)
    pink = cv2.cvtColor(out.clip(0, 255).astype(np.uint8), cv2.COLOR_HSV2RGB_FULL).astype(np.float32)
    res = a.copy(); res[..., :3] = a[..., :3] * (1 - w[..., None]) + pink * w[..., None]
    return Image.fromarray(res.clip(0, 255).astype(np.uint8), "RGBA")

pink_wax(Image.open(RL + "seal.webp")).save(OUT + "seal.webp", quality=92)
cl = Image.open(RL + "closed.webp"); W, H = cl.size
bx = (int(W * .3316) - 6, int(H * .3923) - 6, int(W * (.3316 + .3266)) + 6, int(H * (.3923 + .2141)) + 6)
pink_wax(cl, bx).save(OUT + "closed.webp", quality=90)
print("seal pink")
