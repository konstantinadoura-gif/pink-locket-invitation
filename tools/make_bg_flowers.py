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

def soft(im, op, blur=1.2, sat=0.85):
    im = im.copy()
    rgb = ImageEnhance.Color(im.convert("RGB")).enhance(sat).filter(ImageFilter.GaussianBlur(blur))
    a = im.getchannel("A").filter(ImageFilter.GaussianBlur(blur)).point(lambda v: int(v * op))
    rgb.putalpha(a); return rgb
def put(name, w, x, y, rot=0, op=.4, flip=False, blur=1.2):
    im = P[name]
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).rotate(rot, Image.BICUBIC, expand=True)
    im = soft(im, op, blur)
    bg.alpha_composite(im, (int(x - im.width / 2), int(y - im.height / 2)))

# πίσω στρώση: μεγάλα, πολύ απαλά
put("corner-br", 640, 1000, 120, rot=180, op=.30, blur=2.2)          # πάνω δεξιά (αναποδογυρισμένη γωνία)
put("corner-tl", 600, 20, 1600, rot=180, op=.30, blur=2.2)         # κάτω αριστερά
put("rose", 300, 960, 860, rot=25, op=.28, blur=2.5)
put("rose", 260, 30, 760, rot=-30, op=.28, blur=2.5)
put("corner-tl", 520, 120, 140, op=.38, blur=1.4)
put("corner-br", 560, 860, 1560, op=.38, blur=1.4)
# μεσαία στρώση: κλαδιά & μπουμπούκια στις πλευρές
put("stembud", 260, 70, 1080, rot=-12, op=.42, blur=1.0)
put("droop", 240, 930, 560, rot=8, op=.42, blur=1.0, flip=True)
put("stembud", 220, 950, 1230, rot=20, op=.36, blur=1.2, flip=True)
put("droop", 200, 60, 440, rot=-10, op=.36, blur=1.2)
put("rose", 170, 140, 980, rot=10, op=.40, blur=1.0)
put("rose", 150, 900, 360, rot=-18, op=.40, blur=1.0)
# σκόρπια πέταλα
for i in range(16):
    side = random.choice([0, 1]); x = random.uniform(10, 200) if side == 0 else random.uniform(800, 990)
    if random.random() < .35: x = random.uniform(200, 800)
    y = random.uniform(80, H - 80)
    if 250 < x < 750 and 420 < y < 1280: continue                  # το κέντρο μένει καθαρό για τον φάκελο
    put(random.choice(["rpetal1", "rpetal2", "rpetal3"]), random.randint(48, 80), x, y, rot=random.uniform(0, 360), op=random.uniform(.30, .5), blur=.8)
# απαλό φως στο κέντρο, πίσω από τον φάκελο
yy, xx = np.mgrid[0:H, 0:W]
g = np.exp(-(((xx - W / 2) / (W * .34)) ** 2 + ((yy - H * .48) / (H * .30)) ** 2))
arr = np.asarray(bg).astype(np.float32)
arr[..., :3] = arr[..., :3] * (1 - .45 * g[..., None]) + np.array([253, 246, 244]) * (.45 * g[..., None])
Image.fromarray(arr.clip(0, 255).astype(np.uint8)).convert("RGB").save(IMG + "bg-flowers.webp", quality=80)
print("ok")
