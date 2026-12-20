#!/usr/bin/env python3
"""render_repo.py <sumber> [--nama N] [--sampai siap|valid|render] [--kerja DIR] [--hasil DIR]
Render satu proyek di repo Videorendering (dipakai GitHub Actions; boleh juga dijalankan di PC).
  <sumber> = folder  proyek/<nama>   (berisi src/, public/, CATATAN.md ...)
           | berkas  masuk/<nama>.zip (paket-lanjut.zip, boleh terpecah .001 .002)
Hasil (video-final.mp4, thumbnail-*.jpg, deskripsi.txt, laporan) disalin ke hasil/<nama>/."""
import argparse, glob, os, re, shutil, subprocess, sys, zipfile

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # akar repo/skill
ap = argparse.ArgumentParser()
ap.add_argument("sumber"); ap.add_argument("--nama"); ap.add_argument("--kerja"); ap.add_argument("--hasil")
ap.add_argument("--sampai", choices=["siap", "valid", "render"], default="render")
ap.add_argument("--putaran", type=int, default=8); ap.add_argument("--batas", type=int, default=3000)
a = ap.parse_args()

src = os.path.abspath(a.sumber.rstrip("/"))
nama = a.nama or re.sub(r"\.zip(\.\d+)?$", "", os.path.basename(src))
nama = re.sub(r"[^A-Za-z0-9_.-]+", "-", nama).strip("-") or "video"
kerja = os.path.abspath(a.kerja or os.path.join(AKAR, ".kerja", nama))
hasil = os.path.abspath(a.hasil or os.path.join(AKAR, "hasil", nama))


def sh(cmd, **kw):
    print("$", " ".join(cmd), flush=True)
    return subprocess.run(cmd, **kw)


def wajib(cmd, **kw):
    r = sh(cmd, **kw)
    if r.returncode: sys.exit(f"GAGAL ({r.returncode}): {' '.join(cmd)}")


# 1. mesin: template + skrip + brand + npm install
shutil.rmtree(kerja, ignore_errors=True)
wajib([sys.executable, os.path.join(AKAR, "scripts", "siapkan.py"), kerja])

# 2. tindih dengan isi proyek
if os.path.isdir(src):
    shutil.copytree(src, kerja, dirs_exist_ok=True, ignore=shutil.ignore_patterns(".gitkeep"))
else:
    bagian = sorted(glob.glob(src + ".[0-9][0-9][0-9]")) if not os.path.exists(src) else []
    if bagian:  # paket terpecah -> gabung
        src = os.path.join(kerja, "_paket.zip")
        with open(src, "wb") as o:
            for b in bagian: o.write(open(b, "rb").read())
    if not os.path.exists(src): sys.exit(f"sumber tidak ditemukan: {a.sumber}")
    with zipfile.ZipFile(src) as z: z.extractall(kerja)
if not os.path.exists(os.path.join(kerja, "src", "proyek.json")): sys.exit("src/proyek.json tidak ada di proyek")

# peringatan bila versi mesin repo berbeda dari versi skill yang membuat proyek
mesin = os.path.join(kerja, "MESIN.txt")
if os.path.exists(mesin):
    v_proyek = open(mesin).read().strip().split()[0]; v_repo = open(os.path.join(AKAR, "VERSION")).read().strip()
    if v_proyek != v_repo: print(f"PERINGATAN: proyek dibuat dengan mesin {v_proyek}, repo ini {v_repo}. Sinkronkan folder scripts/template/brand.")
if a.sampai == "siap": print("SIAP:", kerja); sys.exit()

# 3. validasi
wajib([sys.executable, "scripts/validasi_proyek.py", "."], cwd=kerja)
if a.sampai == "valid": print("VALID:", kerja); sys.exit()

# 4. render (ulangi sampai SELESAI)
sh(["npx", "remotion", "browser", "ensure"], cwd=kerja)  # unduh Chrome Headless Shell bila belum ada
selesai = False
for i in range(1, a.putaran + 1):
    r = sh([sys.executable, "scripts/render.py", ".", "--batas", str(a.batas)], cwd=kerja, capture_output=True, text=True)
    print(r.stdout[-3000:], r.stderr[-3000:], flush=True)
    if r.returncode: sys.exit("GAGAL render")
    if "SELESAI" in r.stdout: selesai = True; break
if not selesai: sys.exit("render belum selesai setelah semua putaran")

# 5. periksa + kumpulkan hasil
os.makedirs(hasil, exist_ok=True)
p = subprocess.run([sys.executable, "scripts/periksa.py", "."], cwd=kerja, capture_output=True, text=True)
laporan = p.stdout + p.stderr
print(laporan)
open(os.path.join(hasil, "laporan-periksa.txt"), "w", encoding="utf-8").write(laporan)
for pola in ("out/video-final.mp4", "out/thumbnail-*.jpg", "out/deskripsi.txt", "out/naskah-suara.txt", "out/awal.jpg", "out/periksa.jpg", "deskripsi.txt", "naskah-suara.txt", "CATATAN.md", "PRODUKSI.md", "JUDUL.txt"):
    for f in glob.glob(os.path.join(kerja, pola)): shutil.copy(f, hasil)
print("HASIL:", hasil, sorted(os.listdir(hasil)))
