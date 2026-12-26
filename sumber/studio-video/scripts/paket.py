#!/usr/bin/env python3
"""paket.py <proyek> <nama>.zip [--mode final|pratinjau] [--paksa]
Satu-satunya keluaran skill: zip yang dijatuhkan ke folder jobs/ repo videorendering untuk dirender.
Isi: mesin proyek (src, skrip, package*.json), asset pengguna di public/, JOB.json, CATATAN.md,
PRODUKSI.md, deskripsi.txt, naskah-suara.txt. Tidak berisi brand (sudah di repo), node_modules, atau hasil render.
Nama berkas (tanpa .zip) = nama pekerjaan: pakai nama yang SAMA untuk revisi supaya potongan lama dipakai ulang.
Dipecah otomatis (.zip.001, .002) bila > 24 MB (batas unggah web GitHub 25 MB)."""
import datetime, glob, json, os, re, sys, zipfile
from umum import AKAR, gerbang, daftar_brand
args = [x for x in sys.argv[1:] if not x.startswith("--")]
if len(args) < 2: sys.exit(__doc__)
P, Z = os.path.abspath(args[0]), os.path.abspath(args[1])
mode = sys.argv[sys.argv.index("--mode") + 1] if "--mode" in sys.argv else "final"
if mode not in ("final", "pratinjau"): sys.exit("--mode: final atau pratinjau")
nama = re.sub(r"\.zip$", "", os.path.basename(Z))
if not re.fullmatch(r"[A-Za-z0-9._-]+", nama): sys.exit(f"nama '{nama}' hanya boleh huruf, angka, titik, minus, garis bawah (tanpa spasi)")
os.makedirs(os.path.dirname(Z), exist_ok=True)
# buang hasil lama bernama sama, supaya bagian .zip.00N basi tidak ikut terunggah
for lama in [Z] + glob.glob(glob.escape(Z) + ".[0-9][0-9][0-9]"):
    if os.path.exists(lama): os.remove(lama)
try: d = json.load(open(f"{P}/src/proyek.json", encoding="utf-8"))
except Exception as e: sys.exit(f"src/proyek.json tidak terbaca: {e}")
for f in ("package.json", "package-lock.json", "scripts/render.py", "src/index.tsx"):
    if not os.path.exists(f"{P}/{f}"): sys.exit(f"belum lengkap, tidak ada {f}: jalankan siapkan.py dulu")
if os.path.exists(f"{P}/PRODUKSI.md") and "--paksa" not in sys.argv:  # bagian "6. Kritik" diisi sesudah render
    kurang = gerbang(open(f"{P}/PRODUKSI.md", encoding="utf-8").read())
    if kurang: sys.exit(f"PRODUKSI.md bagian {kurang} belum diisi: lengkapi gerbang 1-5 dulu (atau --paksa)")
mesin = open(f"{AKAR}/VERSI").read().strip() if os.path.exists(f"{AKAR}/VERSI") else "0"
# aset brand tidak ikut: sudah ada di repo
brand = set()
for akar, _, files in os.walk(f"{AKAR}/brand"): brand |= set(files)
brand.discard(".dirapikan")
brand |= daftar_brand()
job = {"nama": nama, "mode": mode, "mesin": mesin, "judul": d.get("judul"), "format": d.get("format"),
       "adegan": len(d["adegan"]), "detik": round(max(a["selesai"] for a in d["adegan"]), 1),
       "dibuat": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")}
LEWATI_DIR = {"node_modules", ".bundle", ".cek", "__pycache__", "out", "hasil", "work", ".git"}
LEWATI_FILE = {"cek.jpg", "cek-thumb.jpg", "periksa.jpg", "awal.jpg", "JOB.json"}
with zipfile.ZipFile(Z, "w", zipfile.ZIP_DEFLATED) as z:
    for akar, dirs, files in os.walk(P):
        dirs[:] = [x for x in dirs if x not in LEWATI_DIR]
        for f in files:
            rel = os.path.relpath(os.path.join(akar, f), P)
            if f in LEWATI_FILE or f.endswith(".zip") or ".zip." in f: continue
            if rel.startswith("public" + os.sep) and f in brand: continue
            z.write(os.path.join(akar, f), rel.replace(os.sep, "/"))
    for f in ("deskripsi.txt", "naskah-suara.txt"):
        if os.path.exists(f"{P}/out/{f}"): z.write(f"{P}/out/{f}", f)
    z.writestr("JOB.json", json.dumps(job, ensure_ascii=False, indent=1))
mb = os.path.getsize(Z) / 1e6
print(f"paket: {Z} ({mb:.1f} MB) | pekerjaan '{nama}' | mode {mode} | {job['detik']} detik, {job['adegan']} adegan")
BATAS = 24_000_000
if os.path.getsize(Z) > BATAS:
    with open(Z, "rb") as f:
        i = 1
        while blok := f.read(BATAS):
            open(f"{Z}.{i:03}", "wb").write(blok); print("bagian:", f"{Z}.{i:03}"); i += 1
    os.remove(Z)
    print("terpecah: unggah SEMUA bagian .zip.001, .002, ... ke jobs/ (digabung otomatis di repo)")
