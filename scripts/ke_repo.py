#!/usr/bin/env python3
"""ke_repo.py <folder-proyek> <nama> [--repo sherlocomp-cyber/Videorendering] [--keluar DIR] [--push]
Menyiapkan isi proyek untuk repo Videorendering di DIR/proyek/<nama>/ :
  * berkas TEKS (proyek.json, captions.json, custom.tsx, CATATAN.md, PRODUKSI.md, deskripsi) -> bisa dikirim lewat put_file
  * media BINER buatan pengguna (narasi, gambar, musik sendiri; aset brand tidak ikut) -> <nama>-media.zip
Daftar tersimpan di DIR/DAFTAR.json. Dengan --push dan env GITHUB_TOKEN: semua (termasuk biner) dikirim lewat GitHub API."""
import argparse, base64, hashlib, json, os, shutil, sys, urllib.request, urllib.error, zipfile

SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument("proyek"); ap.add_argument("nama")
ap.add_argument("--repo", default="sherlocomp-cyber/Videorendering"); ap.add_argument("--keluar"); ap.add_argument("--push", action="store_true")
a = ap.parse_args()
P = os.path.abspath(a.proyek); nama = a.nama.strip().replace(" ", "-")
keluar = os.path.abspath(a.keluar or f"/home/claude/ke-repo-{nama}")
tujuan = os.path.join(keluar, "proyek", nama)
shutil.rmtree(keluar, ignore_errors=True); os.makedirs(tujuan)

# nama berkas brand (siapkan.py menyalinnya ke public/); itu bukan media pengguna
brand = set()
for akar, _, fs in os.walk(os.path.join(SKILL, "brand")):
    brand.update(f.replace(" ", "-") for f in fs)

TEKS = [("src/proyek.json", True), ("src/captions.json", True), ("src/custom.tsx", False), ("CATATAN.md", False),
        ("PRODUKSI.md", False), ("out/deskripsi.txt", False), ("out/naskah-suara.txt", False)]
template = os.path.join(SKILL, "template")
daftar = {"repo": a.repo, "nama": nama, "teks": [], "biner": []}
for rel, wajib in TEKS:
    f = os.path.join(P, rel)
    if not os.path.exists(f):
        if wajib: sys.exit(f"berkas wajib tidak ada: {rel}")
        continue
    t = os.path.join(template, rel)  # custom.tsx/CATATAN/PRODUKSI polos bawaan template tidak perlu dikirim
    if rel in ("src/custom.tsx", "CATATAN.md", "PRODUKSI.md") and os.path.exists(t) and open(t, "rb").read() == open(f, "rb").read(): continue
    dst = os.path.join(tujuan, "deskripsi.txt" if rel == "out/deskripsi.txt" else "naskah-suara.txt" if rel == "out/naskah-suara.txt" else rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy(f, dst)
    daftar["teks"].append(os.path.relpath(dst, keluar))

pub = os.path.join(P, "public"); media = []
for akar, ds, fs in os.walk(pub):
    ds[:] = [d for d in ds if d != "assets"]
    for f in fs:
        if f not in brand: media.append(os.path.join(akar, f))
for f in media:
    rel = os.path.relpath(f, P); dst = os.path.join(tujuan, rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy(f, dst)
    daftar["biner"].append({"path": os.path.relpath(dst, keluar), "mb": round(os.path.getsize(f) / 1e6, 2)})
open(os.path.join(tujuan, "MESIN.txt"), "w").write(open(os.path.join(SKILL, "VERSION")).read().strip() + " (versi mesin studio-video pembuat proyek)\n")
daftar["teks"].append(os.path.relpath(os.path.join(tujuan, "MESIN.txt"), keluar))
if media:
    zp = os.path.join(keluar, f"{nama}-media.zip")
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        for f in media: z.write(f, os.path.relpath(f, P))
    daftar["zip_media"] = zp
json.dump(daftar, open(os.path.join(keluar, "DAFTAR.json"), "w"), indent=1, ensure_ascii=False)
print(f"siap: {keluar}\n  teks : {len(daftar['teks'])} berkas\n  biner: {len(daftar['biner'])} berkas ({sum(b['mb'] for b in daftar['biner']):.1f} MB)")

if not a.push: sys.exit()
tok = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
if not tok: sys.exit("--push butuh env GITHUB_TOKEN; tanpa token kirim berkas teks lewat put_file dan media lewat zip.")


def api(metode, rel, data=None):
    req = urllib.request.Request(f"https://api.github.com/repos/{a.repo}/contents/{rel}", method=metode,
                                 data=json.dumps(data).encode() if data else None,
                                 headers={"Authorization": f"Bearer {tok}", "Accept": "application/vnd.github+json", "User-Agent": "studio-video"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r: return json.load(r)
    except urllib.error.HTTPError as e:
        if e.code == 404 and metode == "GET": return None
        sys.exit(f"GitHub {e.code} untuk {rel}: {e.read()[:300]!r}")


semua = daftar["teks"] + [b["path"] for b in daftar["biner"]]
for rel in semua:
    isi = open(os.path.join(keluar, rel), "rb").read()
    ada = api("GET", rel)
    if ada and ada.get("sha") == hashlib.sha1(b"blob %d\0" % len(isi) + isi).hexdigest(): print("sama   ", rel); continue
    body = {"message": f"studio-video: {nama} ({rel})", "content": base64.b64encode(isi).decode()}
    if ada: body["sha"] = ada["sha"]
    api("PUT", rel, body); print("terkirim", rel)
