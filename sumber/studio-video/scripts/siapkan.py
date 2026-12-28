#!/usr/bin/env python3
"""siapkan.py <folder-proyek> [asset...] [--lengkap] [--perbarui-mesin]
Bawaan (ringan, dipakai Claude): salin template + skrip + asset pengguna ke folder proyek.
--perbarui-mesin : proyek lama memakai mesin gambar skill ini; proyek.json, captions.json, custom.tsx,
CATATAN.md, PRODUKSI.md, dan asset tidak disentuh.
TANPA npm install dan TANPA brand: render dilakukan di repo videorendering, brand sudah ada di sana.
--lengkap : juga salin brand ke public/ dan npm install, untuk merender di komputer sendiri."""
import json, os, shutil, struct, sys
from umum import jalan
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = [x for x in sys.argv[1:] if not x.startswith("--")]
LENGKAP = "--lengkap" in sys.argv
if not args: sys.exit(__doc__)
P = args[0]
# skrip perawatan brand tidak perlu ikut ke proyek
PERAWATAN = ("buat_audio.py", "buat_musik.py", "rapikan_aset.py", "buat_repo.py", "potong_lembar.py", "uji_cache.py", "uji_antrean.py", "uji.py", "__pycache__")
if "--perbarui-mesin" in sys.argv:
    if not os.path.exists(os.path.join(P, "src", "proyek.json")): sys.exit("bukan folder proyek: " + P)
    milik_proyek = ("proyek.json", "captions.json", "custom.tsx")
    shutil.copytree(os.path.join(SKILL, "template", "src"), os.path.join(P, "src"), dirs_exist_ok=True, ignore=shutil.ignore_patterns(*milik_proyek))
    for n in ("package.json", "package-lock.json", "tsconfig.json"): shutil.copy(os.path.join(SKILL, "template", n), os.path.join(P, n))
    shutil.copytree(os.path.join(SKILL, "scripts"), os.path.join(P, "scripts"), dirs_exist_ok=True, ignore=shutil.ignore_patterns(*PERAWATAN))
    print("mesin diperbarui")
if not os.path.exists(os.path.join(P, "package.json")):
    shutil.copytree(os.path.join(SKILL, "template"), P, dirs_exist_ok=True, ignore=shutil.ignore_patterns("node_modules", "foto.pak", "ruang"))
    shutil.copytree(os.path.join(SKILL, "scripts"), os.path.join(P, "scripts"), dirs_exist_ok=True, ignore=shutil.ignore_patterns(*PERAWATAN))
# versi mesin dan daftar nama brand ikut ke proyek (proyek tidak membawa folder brand/)
shutil.copy(os.path.join(SKILL, "VERSI"), os.path.join(P, "VERSI"))
nama_brand = sorted(f for _, _, fs in os.walk(os.path.join(SKILL, "brand")) for f in fs if not f.startswith("."))
if nama_brand:
    with open(os.path.join(P, "brand.txt"), "w", encoding="utf-8") as o: o.write("\n".join(nama_brand) + "\n")
pub = os.path.join(P, "public"); os.makedirs(pub, exist_ok=True)
# potongan tokoh digabung jadi satu berkas (pengunggah skill: maks. 200 file, tanpa zip di dalam zip)
os.makedirs(os.path.join(pub, "foto"), exist_ok=True)
with open(os.path.join(SKILL, "template", "foto.pak"), "rb") as pak:
    indeks = json.loads(pak.read(struct.unpack("<I", pak.read(4))[0]))
    for nama, ukuran in indeks:
        isi = pak.read(ukuran); t = os.path.join(pub, "foto", os.path.basename(nama))
        # yang hilang selalu dipulihkan; --perbarui-mesin juga mengganti versi lama
        if "--perbarui-mesin" in sys.argv or not os.path.exists(t):
            with open(t, "wb") as o: o.write(isi)
# ruang 3D: tekstur dan panorama ke public/ruang, benda p-* menimpa stiker lama
RUANG = os.path.join(SKILL, "template", "ruang")
ada = []
for f in sorted(os.listdir(RUANG)) if os.path.isdir(RUANG) else []:
    n, e = os.path.splitext(f)
    if e != ".webp": continue
    ke = "foto" if n.startswith("p-") else "ruang"
    os.makedirs(os.path.join(pub, ke), exist_ok=True)
    shutil.copy(os.path.join(RUANG, f), os.path.join(pub, ke, f))
    if ke == "ruang": ada.append(n)
with open(os.path.join(P, "src", "ruang.json"), "w", encoding="utf-8") as o: json.dump({"ada": ada}, o)
asset = list(args[1:])
if LENGKAP:
    brand = os.path.join(SKILL, "brand")
    asset += [os.path.join(brand, f) for f in os.listdir(brand)] if os.path.isdir(brand) else []
    au = os.path.join(brand, "audio")
    asset += [os.path.join(au, f) for f in os.listdir(au)] if os.path.isdir(au) else []
for a in asset:
    if os.path.isdir(a) or os.path.basename(a).startswith("."): continue
    nama = os.path.basename(a).replace(" ", "-")
    shutil.copy(a, os.path.join(pub, nama)); print("asset:", nama)
if LENGKAP and not os.path.isdir(os.path.join(P, "node_modules")):
    print("npm install (1-2 menit)...", flush=True)
    jalan(["npm", "install", "--no-audit", "--no-fund"], cwd=P, timeout=280)
print("siap (ringan, tanpa npm; render di repo videorendering):" if not LENGKAP else "siap (lengkap):", P)
