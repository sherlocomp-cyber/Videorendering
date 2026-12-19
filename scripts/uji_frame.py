#!/usr/bin/env python3
"""uji_frame.py <proyek> [--saat 0.72] [--keluar out/frame]
Tes frame kunci: merender per adegan (satu browser, jalur live tanpa panggang):
  - still adegan pada --saat (bagian dari durasi, bawaan 0,72 = isi sudah penuh, sebelum fase pena) -> NN-jenis.png
  - lapisan isi saja (komposisi Beku-N: transparan, tanpa kertas/cipratan) -> isi-NN.png
Pemeriksaan:
  KOSONG    : lapisan isi hampir tidak ada (adegan tanpa isi)
  TERPOTONG : isi menyentuh pita tepi kiri/kanan/bawah (teks atau gambar keluar layar). Cipratan tinta dekoratif
              tidak dihitung karena tidak ada di lapisan isi. Gambar penuh-layar yang sengaja (cover) dilewati di sini
  GAMBAR    : adegan `gambar` ber-objectFit cover kehilangan > 25% sisi gambar (pakai "pas": "utuh")
Menulis lembar.png (kontak semua adegan) untuk dilihat manusia. Kode keluar 1 bila ada masalah.
Butuh Pillow dan numpy (python -m pip install pillow numpy)."""
import argparse, json, os, subprocess, sys
from umum import baca, jalan, browser

ap = argparse.ArgumentParser()
ap.add_argument("proyek"); ap.add_argument("--saat", type=float, default=0.72); ap.add_argument("--keluar", default="out/frame")
a = ap.parse_args(); P = os.path.abspath(a.proyek); d = baca(P)
try:
    import numpy as np
    from PIL import Image, ImageDraw
except ImportError:
    sys.exit("butuh Pillow dan numpy: python -m pip install pillow numpy")

fps = d["fps"]; adegan = d["adegan"]; keluar = os.path.join(P, a.keluar); os.makedirs(keluar, exist_ok=True)
if not os.path.exists(f"{P}/.bundle/index.html"):
    jalan(["npx", "remotion", "bundle", "src/index.tsx", "--out-dir", ".bundle", "--public-dir", "public"], cwd=P)
exe = [x.split("=", 1)[1] for x in browser()]; exe = exe[0] if exe else None
stills, berkas, isi_f = [], [], []
for i, x in enumerate(adegan):
    frame = round(x["mulai"] * fps) + max(1, round((x["selesai"] - x["mulai"]) * a.saat * fps))
    f = f"{keluar}/{i:02}-{x['jenis']}.png"; berkas.append(f)
    stills.append({"id": "Video", "keluar": f, "format": "png", "frame": frame})
    g = f"{keluar}/isi-{i:02}.png"; isi_f.append(g); stills.append({"id": f"Beku-{i}", "keluar": g, "format": "png"})
rn = f"{keluar}/rencana.json"; json.dump({"exe": exe, "stills": stills, "batas": 0, "props": {}}, open(rn, "w"))
r = subprocess.run(["node", "scripts/bantu.mjs", "still", f"{P}/.bundle", rn], cwd=P, capture_output=True, text=True, timeout=280)
if r.returncode: sys.exit("GAGAL render still:\n" + (r.stderr or r.stdout)[-2000:])


def periksa(f, g, x):
    im = np.asarray(Image.open(f).convert("RGB"), dtype=np.float32)
    al = np.asarray(Image.open(g).convert("RGBA"))[:, :, 3] > 128; h, w = al.shape
    isi = float(al.mean())
    b = max(4, int(min(w, h) * 0.008)); sudut = int(min(w, h) * 0.12)
    pita = {"kiri": al[sudut:h - sudut, :b], "kanan": al[sudut:h - sudut, w - b:], "bawah": al[h - b:, sudut:w - sudut]}
    tepi = {k: float(v.mean()) for k, v in pita.items()}
    masalah = []
    if isi < 0.004: masalah.append(f"KOSONG (isi {isi * 100:.2f}%)")
    penuh = x["jenis"] == "gambar"   # media memang selebar layar; pemotongannya dicek terpisah (GAMBAR)
    if not penuh:
        potret = bool(x.get("karakter")) and x.get("tampil") != "penuh"   # potret setengah badan memang menempel di tepi bawah
        for k, v in tepi.items():
            if k == "bawah" and potret: continue
            if v > 0.03: masalah.append(f"TERPOTONG di tepi {k} ({v * 100:.1f}% isi menyentuh tepi)")
    if x["jenis"] == "gambar" and x.get("file") and not str(x["file"]).lower().endswith((".mp4", ".mov", ".webm")):
        pf = os.path.join(P, "public", os.path.basename(str(x["file"])))
        if os.path.exists(pf):
            gw, gh = Image.open(pf).size; kw, kh = d.get("ukuran") or (w, h)
            if x.get("pas") != "utuh":
                potong = 1 - min(gw / gh, w / h) / max(gw / gh, w / h)
                if potong > 0.25: masalah.append(f"GAMBAR terpotong ~{potong * 100:.0f}% oleh cover ({gw}x{gh} di {w}x{h}); pakai \"pas\": \"utuh\"")
    return isi, max(tepi.values()), masalah


gagal = 0
for i, f in enumerate(berkas):
    isi, tepi, masalah = periksa(f, isi_f[i], adegan[i]); jenis = adegan[i]["jenis"]
    if masalah: gagal += 1; print(f"MASALAH adegan {i} ({jenis}): " + "; ".join(masalah))
    else: print(f"OK      adegan {i} ({jenis}): isi {isi * 100:.1f}% | tepi {tepi * 100:.2f}%")

# lembar kontak: semua adegan berdampingan (untuk dilihat manusia)
kol = min(len(berkas), 7); lebar = 240; ims = [Image.open(f).convert("RGB") for f in berkas]
tinggi = round(lebar * ims[0].height / ims[0].width); baris = -(-len(ims) // kol)
lembar = Image.new("RGB", (kol * lebar, baris * (tinggi + 16)), "#222")
dr = ImageDraw.Draw(lembar)
for i, im in enumerate(ims):
    x, y = (i % kol) * lebar, (i // kol) * (tinggi + 16)
    lembar.paste(im.resize((lebar, tinggi)), (x, y + 16)); dr.text((x + 4, y + 2), f"{i} {adegan[i]['jenis']}", fill="#ddd")
lembar.save(f"{keluar}/lembar.png")
print(f"lembar kontak: {a.keluar}/lembar.png | {len(berkas) - gagal}/{len(berkas)} adegan lolos")
sys.exit(1 if gagal else 0)
