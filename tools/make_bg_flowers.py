# Φόντο πίσω από τον φάκελο: χαρτί + τα ροζ τριαντάφυλλα της πελάτισσας ξεθωριασμένα (σαν ακουαρέλα) σε όλες τις άκρες.
# Μία έτοιμη εικόνα (img/bg-flowers.webp) → καμία επιπλέον δουλειά για το κινητό.
from PIL import Image, ImageFilter, ImageEnhance
import numpy as np, random
IMG = r"C:/Users/konst/OneDrive/Desktop/games/wedding-pink-locket/img/"
W, H = 1000, 1700
random.seed(11)
paper = Image.open(IMG + "parchment.webp").convert("RGB").resize((W, H), Image.LANCZOS)
tint = Image.new("RGB", (W, H), (246, 222, 222))
bg = Image.blend(paper, tint, 0.38).convert("RGBA")
P = {n: Image.open(IMG + n + ".webp").convert("RGBA") for n in ["corner-tl", "corner-br", "rose", "droop", "stembud", "rpetal1", "rpetal2", "rpetal3"]}

def soft(im, op, blur=0, sat=1.0):
    im = im.copy()
    rgb = ImageEnhance.Color(im.convert("RGB")).enhance(sat)
    a = im.getchannel("A").point(lambda v: int(v * op))
    if blur: rgb = rgb.filter(ImageFilter.GaussianBlur(blur)); a = a.filter(ImageFilter.GaussianBlur(blur))
    rgb.putalpha(a); return rgb
def put(name, w, x, y, rot=0, op=.4, flip=False, blur=1.2):
    im = P[name]
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).rotate(rot, Image.BICUBIC, expand=True)
    im = soft(im, op, blur)
    bg.alpha_composite(im, (int(x - im.width / 2), int(y - im.height / 2)))

# ΟΛΑ καθαρά, σε πλήρες χρώμα (η πελάτισσα δεν θέλει ξεθωριασμένα) — μόνο στις άκρες.
# Οι γωνίες πάνω αριστερά / κάτω δεξιά είναι ξεχωριστές εικόνες που λικνίζονται (fcor), εδώ μπαίνουν οι άλλες δύο γωνίες + οι πλευρές.
put("corner-br", 600, 985, 130, rot=180, op=1, blur=0)             # πάνω δεξιά
put("corner-tl", 560, 15, 1590, rot=180, op=1, blur=0)             # κάτω αριστερά
put("rose", 210, 905, 820, rot=25, op=1, blur=0)                  # δεξιά πλευρά
put("stembud", 210, 895, 1130, rot=18, op=1, blur=0, flip=True)
put("rose", 190, 105, 760, rot=-30, op=1, blur=0)                  # αριστερή πλευρά
put("droop", 200, 120, 520, rot=-10, op=1, blur=0)
put("rose", 140, 120, 1040, rot=10, op=1, blur=0)
for x, y, r, n in [(150, 600, 40, "rpetal1"), (880, 560, 200, "rpetal2"), (120, 1260, 120, "rpetal3"),
                   (900, 1330, 300, "rpetal1"), (620, 1450, 80, "rpetal2"), (380, 260, 160, "rpetal3")]:
    put(n, 70, x, y, rot=r, op=1, blur=0)
# απαλό φως στο κέντρο, πίσω από τον φάκελο
yy, xx = np.mgrid[0:H, 0:W]
g = np.exp(-(((xx - W / 2) / (W * .34)) ** 2 + ((yy - H * .48) / (H * .30)) ** 2))
arr = np.asarray(bg).astype(np.float32)
arr[..., :3] = arr[..., :3] * (1 - .25 * g[..., None]) + np.array([253, 246, 244]) * (.25 * g[..., None])
Image.fromarray(arr.clip(0, 255).astype(np.uint8)).convert("RGB").save(IMG + "bg-flowers.webp", quality=80)
print("ok")
