#!/usr/bin/env python3
"""potong_lembar.py <lembar.png> <kotak.json> <folder-keluar>
kotak.json: {"nama": [x0,y0,x1,y1], ...} dalam piksel lembar. Komponen piksel (alpha>25) yang titik beratnya
berada di dalam kotak diambil, dipangkas rapat, disimpan <folder-keluar>/<nama>.webp, plus montase.png untuk diperiksa.
Perawatan saja; tidak ikut ke proyek video."""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
if len(sys.argv) < 4: sys.exit(__doc__)
lembar, kotak, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
arr = np.array(Image.open(lembar).convert("RGBA")); ada = arr[..., 3] > 25
lab, k = ndi.label(ada); idx = np.arange(1, k + 1)
luas = ndi.sum(ada, lab, idx); pusat = np.array(ndi.center_of_mass(ada, lab, idx))
hasil = {}
for nama, (x0, y0, x1, y1) in json.load(open(kotak)).items():
    ids = [i + 1 for i in range(k) if luas[i] >= 40 and x0 <= pusat[i][1] < x1 and y0 <= pusat[i][0] < y1]
    if not ids: print("kosong:", nama); continue
    m = np.isin(lab, ids); ys, xs = np.where(m)
    c = arr[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy(); c[~m[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 3] = 0
    im = Image.fromarray(c); im.save(f"{out}/{nama}.webp", "WEBP", quality=90, method=6); hasil[nama] = im.size
cols, sel = 10, 150
M = Image.new("RGB", (cols * sel, ((len(hasil) + cols - 1) // cols) * sel), (200, 205, 210)); d = ImageDraw.Draw(M)
for i, (n, _) in enumerate(hasil.items()):
    im = Image.open(f"{out}/{n}.webp"); im.thumbnail((sel - 8, sel - 22)); x, y = (i % cols) * sel, (i // cols) * sel
    M.paste(im, (x + 4, y + 18), im); d.text((x + 3, y + 3), f"{n} {hasil[n][0]}x{hasil[n][1]}", fill="black")
M.save(f"{out}/montase.png"); print(len(hasil), "potongan; ukuran [lebar,tinggi]:"); print(json.dumps(hasil))
