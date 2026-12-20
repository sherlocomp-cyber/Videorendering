#!/usr/bin/env python3
"""proses_masuk.py [--sumber S ...] [--tanpa-rilis] [--kering]
Dipakai GitHub Actions di repo Videorendering. Memproses kotak masuk `masuk/`:
  1. tiap masuk/<nama>.zip (atau .zip.001 ...) dirender lewat scripts/render_repo.py -> hasil/<nama>/
  2. dibuat Release `video-<nama>-<tanggal-jam-detik>`: video, thumbnail, deskripsi, dan zip proyek (cadangan masukan)
  3. retensi (retensi.json): versi lama judul yang sama dijadikan cadangan lalu yang lebih lama dihapus;
     total rilis video dibatasi; zip di masuk/ dihapus setelah sukses (gagal -> gagal/)
--sumber boleh diulang (mis. proyek/<nama>) dan ditambahkan ke isi masuk/; --tanpa-masuk hanya memproses --sumber.
--bersih: tidak merender, hanya menerapkan retensi ke semua rilis video yang ada.  --kering: cetak perintah gh tanpa menjalankan.
Kode keluar 1 bila ada yang gagal (yang lain tetap diproses)."""
import argparse, glob, json, os, re, shutil, subprocess, sys, time, zipfile

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument("--sumber", action="append", default=[]); ap.add_argument("--tanpa-rilis", action="store_true"); ap.add_argument("--kering", action="store_true")
ap.add_argument("--tanpa-masuk", action="store_true"); ap.add_argument("--bersih", action="store_true")
a = ap.parse_args()
os.chdir(AKAR)
RENDER = os.environ.get("VR_RENDER") or os.path.join("scripts", "render_repo.py")

RETENSI = {"versi_per_judul": 2, "maks_total_rilis": 10, "hapus_zip_masuk": True}  # 0 = tanpa batas
if os.path.exists("retensi.json"):
    try: RETENSI.update({k: v for k, v in json.load(open("retensi.json", encoding="utf-8")).items() if k in RETENSI})
    except Exception as e: print("PERINGATAN: retensi.json tidak terbaca, pakai bawaan:", e)


def gh(*args, cek=True):
    print("$ gh", " ".join(args), flush=True)
    if a.kering: return ""
    r = subprocess.run(["gh", *args], capture_output=True, text=True)
    if r.returncode and cek: raise RuntimeError(f"gh {args[0]} gagal: {r.stderr.strip()[:300]}")
    return r.stdout


def nama_dari(s):
    return re.sub(r"[^A-Za-z0-9_.-]+", "-", re.sub(r"\.zip(\.\d+)?$", "", os.path.basename(s.rstrip("/")))).strip("-") or "video"


def bagian_zip(s):  # semua berkas fisik milik satu sumber zip
    return [f for f in [s] + sorted(glob.glob(s + ".[0-9][0-9][0-9]")) if os.path.exists(f)]



def rilis_video():
    return [d for d in json.loads(gh("release", "list", "--limit", "300", "--json", "tagName,name,createdAt") or "[]") if d["tagName"].startswith("video-")]


def pangkas_judul(nama, daftar):
    """Versi terbaru = utama, sebelumnya = cadangan, selebihnya dihapus."""
    mine = sorted([d for d in daftar if re.fullmatch(rf"video-{re.escape(nama)}-\d{{8}}-\d{{6}}", d["tagName"])], key=lambda d: d["createdAt"], reverse=True)
    for i, d in enumerate(mine):
        if RETENSI["versi_per_judul"] and i >= RETENSI["versi_per_judul"]: gh("release", "delete", d["tagName"], "--cleanup-tag", "--yes", cek=False)
        elif i >= 1 and not d["name"].startswith("[CADANGAN] "): gh("release", "edit", d["tagName"], "--title", "[CADANGAN] " + d["name"], "--latest=false", cek=False)


def pangkas_total():
    """Batasi jumlah rilis video seluruhnya; yang terlama dihapus lebih dulu."""
    if not RETENSI["maks_total_rilis"]: return
    daftar = sorted(rilis_video(), key=lambda d: d["createdAt"], reverse=True)
    for d in daftar[RETENSI["maks_total_rilis"]:]: gh("release", "delete", d["tagName"], "--cleanup-tag", "--yes", cek=False)


if a.bersih:
    daftar = rilis_video()
    for n in sorted({m.group(1) for d in daftar if (m := re.fullmatch(r"video-(.+)-\d{8}-\d{6}", d["tagName"]))}): pangkas_judul(n, daftar)
    pangkas_total(); print("retensi diterapkan."); sys.exit()

# --- cari sumber
sumber = list(a.sumber)
if not a.tanpa_masuk:
    for f in sorted(glob.glob("masuk/*.zip")): sumber.append(f)
    for f in sorted(glob.glob("masuk/*.zip.001")):
        if f[:-4] not in sumber: sumber.append(f[:-4])
if not sumber: print("masuk/ kosong: tidak ada yang dirender."); sys.exit()
print("Akan diproses:", sumber)

ringkas, gagal_ada = [], False
for s in sumber:
    nama = nama_dari(s); hasil = os.path.join("hasil", nama); mulai = time.time()
    shutil.rmtree(hasil, ignore_errors=True)
    r = subprocess.run([sys.executable, RENDER, s, "--nama", nama])
    ok = r.returncode == 0 and os.path.exists(os.path.join(hasil, "video-final.mp4"))
    if ok and not a.tanpa_rilis:
        try:
            judul = nama
            jt = os.path.join(hasil, "JUDUL.txt")
            if os.path.exists(jt): judul = open(jt, encoding="utf-8").read().strip().splitlines()[0] or nama
            elif os.path.isdir(s) and os.path.exists(os.path.join(s, "JUDUL.txt")): judul = open(os.path.join(s, "JUDUL.txt"), encoding="utf-8").read().strip() or nama
            tag = f"video-{nama}-{time.strftime('%Y%m%d-%H%M%S')}"
            lampir = [os.path.join(hasil, "video-final.mp4")] + sorted(glob.glob(os.path.join(hasil, "thumbnail-*.jpg")))
            if os.path.exists(os.path.join(hasil, "deskripsi.txt")): lampir.append(os.path.join(hasil, "deskripsi.txt"))
            if os.path.exists(os.path.join(hasil, "naskah-suara.txt")): lampir.append(os.path.join(hasil, "naskah-suara.txt"))
            if os.path.isfile(s) and s.endswith(".zip"): shutil.copy(s, os.path.join(hasil, f"{nama}-proyek.zip")); lampir.append(os.path.join(hasil, f"{nama}-proyek.zip"))
            catatan = os.path.join(hasil, "deskripsi.txt") if os.path.exists(os.path.join(hasil, "deskripsi.txt")) else None
            gh("release", "create", tag, *lampir, "--title", judul, *(["--notes-file", catatan] if catatan else ["--notes", f"Render {judul}"]), "--latest")

            pangkas_judul(nama, rilis_video())
        except Exception as e:
            ok = False; print("GAGAL rilis:", e)

    # --- zip di masuk/: dihapus bila sukses (cadangannya ada di Release), dipindah ke gagal/ bila gagal
    if os.path.isfile(s) or glob.glob(s + ".[0-9][0-9][0-9]"):
        if ok and RETENSI["hapus_zip_masuk"]:
            for f in bagian_zip(s): os.remove(f)
        elif not ok:
            os.makedirs("gagal", exist_ok=True)
            for f in bagian_zip(s): shutil.move(f, os.path.join("gagal", os.path.basename(f)))
    gagal_ada |= not ok
    ringkas.append((nama, ok, round(time.time() - mulai)))

# --- batas total rilis video
if not a.tanpa_rilis:
    try: pangkas_total()
    except Exception as e: print("PERINGATAN: pembatasan total rilis dilewati:", e)

baris = ["## Hasil render", "", "| Video | Status | Detik |", "|---|---|---|"] + [f"| {n} | {'selesai' if ok else 'GAGAL (zip dipindah ke gagal/)'} | {d} |" for n, ok, d in ringkas]
print("\n".join(baris))
if os.environ.get("GITHUB_STEP_SUMMARY"): open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8").write("\n".join(baris) + "\n")
sys.exit(1 if gagal_ada else 0)
