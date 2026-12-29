#!/usr/bin/env python3
"""paket.py <proyek> <nama>.zip [--mode final|pratinjau] [--paksa] [--pc]
--pc : paket untuk dirender di PC pengguna (ikut brand + RENDER.bat). Jalankan paket.py dari folder skill.
Satu-satunya keluaran skill: zip yang dijatuhkan ke folder jobs/ repo videorendering untuk dirender.
Isi: mesin proyek (src, skrip, package*.json), asset pengguna di public/, JOB.json, CATATAN.md,
PRODUKSI.md, deskripsi.txt, naskah-suara.txt. Tidak berisi brand (sudah di repo), node_modules, atau hasil render.
Nama berkas (tanpa .zip) = nama pekerjaan: pakai nama yang SAMA untuk revisi supaya potongan lama dipakai ulang.
Dipecah otomatis (.zip.001, .002) bila > 24 MB (batas unggah web GitHub 25 MB)."""
import datetime, glob, json, os, re, sys, zipfile
from umum import AKAR, gerbang, daftar_brand

BAT = r"""@echo off
cd /d "%~dp0"
set PYTHONUTF8=1
where node >nul 2>nul || goto kurang
where ffmpeg >nul 2>nul || goto kurang
where ffprobe >nul 2>nul || goto kurang
set PY=python
where py >nul 2>nul && set PY=py -3
%PY% --version >nul 2>nul || goto kurang
if not exist node_modules\.siap (
  echo [1/2] Memasang komponen, hanya sekali...
  call npm ci --no-audit --no-fund || goto gagal
  echo ok> node_modules\.siap
)
echo [2/2] Merender video. Jangan tutup jendela ini.
%PY% scripts\render.py . %* || goto gagal
echo.
echo SELESAI. Hasil: Videos\Hasil Studio Video
if exist "%USERPROFILE%\Videos\Hasil Studio Video" (start "" "%USERPROFILE%\Videos\Hasil Studio Video") else start "" "%~dp0out"
pause
exit /b 0
:kurang
echo Ada program yang belum terpasang. Jalankan di Command Prompt, satu per satu:
echo   winget install OpenJS.NodeJS.LTS
echo   winget install Python.Python.3.12
echo   winget install Gyan.FFmpeg
echo Lalu buka RENDER.bat lagi.
pause
exit /b 1
:gagal
echo Render berhenti. Foto pesan di atas dan kirim ke chat.
echo Menjalankan RENDER.bat lagi melanjutkan dari potongan terakhir.
pause
exit /b 1
"""
SH = """#!/bin/sh
cd "$(dirname "$0")" || exit 1
[ -f node_modules/.siap ] || { npm ci --no-audit --no-fund && touch node_modules/.siap; } || exit 1
exec python3 scripts/render.py . "$@"
"""
args = [x for x in sys.argv[1:] if not x.startswith("--")]
if len(args) < 2: sys.exit(__doc__)
P, Z = os.path.abspath(args[0]), os.path.abspath(args[1])
mode = sys.argv[sys.argv.index("--mode") + 1] if "--mode" in sys.argv else "final"
if mode not in ("final", "pratinjau"): sys.exit("--mode: final atau pratinjau")
nama = re.sub(r"\.zip$", "", os.path.basename(Z))
if not re.fullmatch(r"[A-Za-z0-9._-]+", nama): sys.exit(f"nama '{nama}' hanya boleh huruf, angka, titik, minus, garis bawah (tanpa spasi)")
PC = "--pc" in sys.argv
if PC and not os.path.isdir(f"{AKAR}/brand"):
    sys.exit("--pc butuh aset brand: jalankan python <folder-skill>/scripts/paket.py ... --pc")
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
if PC:
    with zipfile.ZipFile(Z, "w", zipfile.ZIP_DEFLATED) as z:
        dalam, ada = re.sub(r"-pc$", "", nama) + "-pc/", set()
        for akar, dirs, files in os.walk(P):
            dirs[:] = [x for x in dirs if x not in LEWATI_DIR]
            for f in files:
                rel = os.path.relpath(os.path.join(akar, f), P).replace(os.sep, "/")
                if f in LEWATI_FILE or f.endswith(".zip") or ".zip." in f or rel.startswith("scripts/"): continue
                z.write(os.path.join(akar, f), dalam + rel); ada.add(rel)
        for f in os.listdir(f"{AKAR}/scripts"):  # mesin render terbaru dari skill
            if f.endswith(".py"): z.write(f"{AKAR}/scripts/{f}", f"{dalam}scripts/{f}")
        for akar, _, files in os.walk(f"{AKAR}/brand"):
            for f in files:
                if not f.startswith(".") and f"public/{f}" not in ada: z.write(os.path.join(akar, f), f"{dalam}public/{f}")
        if os.path.exists(f"{P}/out/deskripsi.txt"): z.write(f"{P}/out/deskripsi.txt", dalam + "deskripsi.txt")
        z.writestr(dalam + "RENDER.bat", BAT.replace("\n", "\r\n"))
        z.writestr(dalam + "render.sh", SH)
        z.writestr(dalam + "PAKET-PC", dalam[:-4])
    print(f"paket PC: {Z} ({os.path.getsize(Z) / 1e6:.1f} MB) | ekstrak, lalu klik dua kali {dalam}RENDER.bat")
    raise SystemExit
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
