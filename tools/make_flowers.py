# Τα ροζ λουλούδια της πελάτισσας (wedding card pink locket/pink-roses-elements.webp) γύρω από τον φάκελο:
# 2 γωνίες, μπουμπούκι με μίσχο, γερτό μπουμπούκι, τριαντάφυλλο, 3 πέταλα (για όσα πέφτουν).
from PIL import Image
import numpy as np, cv2
SRC = r"C:/Users/konst/OneDrive/Desktop/games/wedding card pink locket/pink-roses-elements.webp"
OUT = r"C:/Users/konst/OneDrive/Desktop/games/wedding-pink-locket/img/"
im = Image.open(SRC).convert("RGBA"); a = np.asarray(im)
m = cv2.dilate((a[..., 3] > 20).astype(np.uint8), np.ones((15, 15), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
parts = sorted([i for i in range(1, n) if st[i][4] > 1500], key=lambda i: (st[i][1] // 300, st[i][0]))
names = ["corner-tl", "corner-br", "droop", "rose", "stembud", "rpetal1", "rpetal2", "rpetal3"]
# σειρά: (γραμμή, x) → [TL γωνία, BR γωνία], [τριαντάφυλλο, γερτό, μίσχος], [πέταλα]
order = {}
row0 = [i for i in parts if st[i][1] < 300]; row1 = [i for i in parts if 300 <= st[i][1] < 1080]; row2 = [i for i in parts if st[i][1] >= 1080]
order.update(zip(["corner-tl", "corner-br"], row0)); order.update(zip(["rose", "droop", "stembud"], row1)); order.update(zip(["rpetal1", "rpetal2", "rpetal3"], row2))
width = {"corner-tl": 560, "corner-br": 620, "droop": 300, "rose": 220, "stembud": 300, "rpetal1": 110, "rpetal2": 110, "rpetal3": 110}
for nm, i in order.items():
    x, y, w, h, _ = st[i]
    piece = a[y:y + h, x:x + w].copy()
    piece[..., 3] = np.where(lab[y:y + h, x:x + w] == i, piece[..., 3], 0)
    p = Image.fromarray(piece); W = min(width[nm], w)
    p = p.resize((W, round(h * W / w)), Image.LANCZOS)
    p.save(OUT + nm + ".webp", quality=86); print(nm, p.size)
