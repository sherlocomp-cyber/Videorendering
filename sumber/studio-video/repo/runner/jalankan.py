#!/usr/bin/env python3
"""jalankan.py buka|kerjakan|kumpulkan <nama> [--batas DETIK] [--sekali]

Dipanggil oleh .github/workflows/render.yml (atau manual di komputer untuk uji).
  buka      gabung dan ekstrak jobs/<nama>.zip ke work/<nama>/, pasang brand ke public/
  kerjakan  npm ci, validasi, render sampai SELESAI, pratinjau, pemeriksaan mutu
  kumpulkan kumpulkan keluaran ke hasil/<nama>/ (berjalan juga saat gagal, untuk diagnosis)
Kualitas render ditentukan seluruhnya oleh scripts/render.py di dalam paket; runner tidak mengubahnya."""
import argparse, glob, json, os, re, shutil, subprocess, sys, zipfile

ROOT = os.environ.get("REPO_ROOT") or os.getcwd()  # REPO_ROOT: akar repo (bawaan: folder kerja)
JOBS, WORK, HASIL, CACHE, BRAND = (f"{ROOT}/{x}" for x in ("jobs", "work", "hasil", "cache/segmen", "brand"))
BRAND = os.environ.get("BRAND_SKILL") or BRAND  # BRAND_SKILL: folder brand/ dari skill yang diunggah ke skill/

def galat(pesan):
    print(f"::error::{pesan}"); sys.exit(1)

def tee(cmd, cwd, env=None):
    """Jalankan, tampilkan keluaran langsung (log Actions), kembalikan (kode, teks)."""
    print("$", " ".join(cmd), flush=True)
    p = subprocess.Popen(cmd, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1, env=env)
    out = []
    for baris in p.stdout:
        sys.stdout.write(baris); sys.stdout.flush(); out.append(baris)
    p.wait()
    return p.returncode, "".join(out)

def py(*a): return [sys.executable, "-u", *a]

def baca_job(W):
    try: return json.load(open(f"{W}/JOB.json", encoding="utf-8"))
    except Exception: return {}

def buka(nama):
    bagian = sorted(glob.glob(f"{JOBS}/{nama}.zip.[0-9][0-9][0-9]"))
    if bagian: sumber = bagian
    elif os.path.exists(f"{JOBS}/{nama}.zip"): sumber = [f"{JOBS}/{nama}.zip"]
    else: galat(f"tidak ada jobs/{nama}.zip")
    os.makedirs(WORK, exist_ok=True)
    zipf = f"{WORK}/{nama}.zip"
    with open(zipf, "wb") as o:
        for s in sumber: o.write(open(s, "rb").read())
    W = f"{WORK}/{nama}"; shutil.rmtree(W, ignore_errors=True); os.makedirs(W)
    with zipfile.ZipFile(zipf) as z:
        for m in z.infolist():  # tolak jalur berbahaya (zip-slip)
            tujuan = os.path.realpath(os.path.join(W, m.filename))
            if not tujuan.startswith(os.path.realpath(W) + os.sep) and tujuan != os.path.realpath(W): galat(f"jalur tidak aman di zip: {m.filename}")
        z.extractall(W)
    if not os.path.exists(f"{W}/src/proyek.json"):  # zip dibuat dari folder: satu tingkat lebih dalam
        dalam = [x for x in glob.glob(f"{W}/*/src/proyek.json")]
        if len(dalam) == 1:
            sub = os.path.dirname(os.path.dirname(dalam[0]))
            for x in os.listdir(sub): shutil.move(f"{sub}/{x}", f"{W}/{x}")
            os.rmdir(sub)
    for f in ("src/proyek.json", "package.json", "package-lock.json", "scripts/render.py", "src/index.tsx"):
        if not os.path.exists(f"{W}/{f}"): galat(f"paket tidak lengkap, tidak ada {f}. Buat ulang dengan paket.py")
    pub = f"{W}/public"; os.makedirs(pub, exist_ok=True)
    if not os.path.exists(f"{BRAND}/logo-sherlocomp.png"): galat("brand tidak ditemukan: unggah berkas .skill (studio-video) ke folder skill/ di repo")
    for akar, _, files in os.walk(BRAND):
        for f in files:
            if f.startswith("."): continue
            if not os.path.exists(f"{pub}/{f}"): shutil.copy(f"{akar}/{f}", f"{pub}/{f}")  # aset proyek menang atas brand
    job = baca_job(W)
    print(f"paket '{nama}' dibuka | mode {job.get('mode', 'final')} | {job.get('judul')} | {job.get('detik')} detik | mesin {job.get('mesin')} | dibuat {job.get('dibuat')}")
    if job.get("nama") and job["nama"] != nama: print(f"::warning::nama di JOB.json ({job['nama']}) berbeda dari nama berkas ({nama})")

def kerjakan(nama, batas, sekali):
    W = f"{WORK}/{nama}"
    if not os.path.isdir(W): galat("jalankan 'buka' dulu")
    job = baca_job(W); mode = job.get("mode", "final")
    if not os.path.isdir(f"{W}/node_modules"):
        rc, _ = tee(["npm", "ci", "--no-audit", "--no-fund"], W)
        if rc: galat("npm ci gagal")
    rc, _ = tee(py("scripts/cek.py", ".", "--statis"), W)
    if rc: galat("storyboard tidak lolos validasi (lihat baris di atas)")
    # potongan hasil render disimpan di cache/ agar revisi berikutnya tidak merender semuanya lagi
    os.makedirs(f"{CACHE}/{nama}", exist_ok=True); os.makedirs(f"{W}/out", exist_ok=True)
    if not os.path.islink(f"{W}/out/segmen"):
        shutil.rmtree(f"{W}/out/segmen", ignore_errors=True); os.symlink(os.path.abspath(f"{CACHE}/{nama}"), f"{W}/out/segmen")
    env = dict(os.environ, BRAND_DIR=BRAND)
    kon = ["--konkurensi", str(os.cpu_count() or 2)]
    bt = ["--batas", str(batas)] if batas else []
    if mode == "pratinjau":
        rc, _ = tee(py("scripts/render.py", ".", "--bundel-saja", *kon), W, env)
        if rc: galat("pembuatan bundel gagal")
    else:
        for _ in range(200):
            rc, teks = tee(py("scripts/render.py", ".", *kon, *bt), W, env)
            if rc: galat("render gagal (lihat log di atas)")
            if "SELESAI:" in teks: break
            if "JEDA" in teks:
                if sekali: print("belum selesai: jalankan lagi"); sys.exit(3)
                continue
            galat("render berhenti sebelum SELESAI")
    tee(py("scripts/cek.py", ".", "--pakai-bundel"), W, env)  # kontak sheet adegan: tidak menggagalkan pekerjaan
    if mode != "pratinjau":
        rc, teks = tee(py("scripts/periksa.py", "."), W, env)
        open(f"{W}/laporan.txt", "w", encoding="utf-8").write(teks)
        if "MASALAH" in teks: print("::warning::periksa.py menemukan MASALAH, lihat laporan di rilis")

KEPALA = re.compile(r"(?i)^[ \t]*(judul cadangan|judul|deskripsi|caption|tagar|tag|saran unggah)[ \t]*(?::[ \t]*(.*))?$")

def pilah(teks):
    """Pisahkan teks unggahan menjadi (judul, deskripsi+tagar, tag, catatan) menurut baris kepalanya."""
    isi, kunci = {}, ""
    for baris in teks.splitlines():
        m = KEPALA.match(baris)
        if m:
            kunci, baris = m.group(1).lower(), m.group(2) or ""
            isi.setdefault(kunci, [])
            if not baris: continue
        isi.setdefault(kunci, []).append(baris)
    ambil = lambda *k: "\n\n".join(t for t in ("\n".join(isi.get(x, [])).strip() for x in k) if t)
    catatan = [f"{label}:\n{ambil(k)}" for k, label in (("judul cadangan", "JUDUL CADANGAN"), ("saran unggah", "SARAN UNGGAH")) if ambil(k)]
    return ambil("judul"), ambil("", "deskripsi", "caption", "tagar"), ambil("tag"), "\n\n".join(catatan)

def blok_deskripsi(berkas):
    """Judul dan deskripsi+tagar jadi blok kode terpisah (masing-masing ada tombol salin);
    judul cadangan dan saran unggah dilipat. Baris '=== Nama' memisahkan platform."""
    if not os.path.exists(berkas): return []
    teks = open(berkas, encoding="utf-8").read()
    bagian = re.split(r"(?m)^===[ \t]*(.+?)[ \t=]*$\n?", teks)
    out = []
    for i in range(0, len(bagian), 2):
        if not bagian[i].strip(): continue
        platform = f" {bagian[i - 1]}" if i else ""
        judul, desk, tag, catatan = pilah(bagian[i])
        for nama, x in (("Judul", judul), ("Deskripsi", desk), ("Tag", tag)):
            if x: out += [f"### {nama}{platform}", "````text", x, "````", ""]
        if catatan: out += ["<details>", f"<summary>Cadangan judul dan saran unggah{platform}</summary>", "", "````text", catatan, "````", "", "</details>", ""]
    return out

def kumpulkan(nama):
    W = f"{WORK}/{nama}"; H = f"{HASIL}/{nama}"; R = f"{H}/rilis"
    shutil.rmtree(H, ignore_errors=True); os.makedirs(R)
    if not os.path.isdir(W): return
    job = baca_job(W); mode = job.get("mode", "final")
    salin = [("out/video-final.mp4", f"{nama}.mp4")] + [(f"out/thumbnail-{x}.jpg", f"thumbnail-{x}.jpg") for x in ("9x16", "16x9", "1x1")]
    salin += [(f, f) for f in ("cek.jpg", "cek-thumb.jpg", "periksa.jpg", "awal.jpg", "laporan.txt", "deskripsi.txt", "naskah-suara.txt", "CATATAN.md", "PRODUKSI.md")]
    for sumber, tujuan in salin:
        if os.path.exists(f"{W}/{sumber}"): shutil.copy(f"{W}/{sumber}", f"{R}/{tujuan}")
    zipf = f"{WORK}/{nama}.zip"  # paket sumber ikut di rilis: arsip + bahan revisi di akun Claude mana pun
    if os.path.exists(zipf) and os.path.getsize(zipf) < 90_000_000: shutil.copy(zipf, f"{R}/{nama}-paket.zip")
    laporan = open(f"{W}/laporan.txt", encoding="utf-8").read().strip() if os.path.exists(f"{W}/laporan.txt") else "(pratinjau: tidak ada video)"
    ada = sorted(os.listdir(R))
    badan = [f"**{job.get('judul') or nama}** | mode `{mode}` | paket dibuat {job.get('dibuat')}", ""]
    badan += blok_deskripsi(f"{W}/deskripsi.txt")  # paling atas: tanpa unduh
    badan += ["### Laporan pemeriksaan", "```", laporan, "```", "",
              "Berkas: " + ", ".join(f"`{x}`" for x in ada),
              "", "Revisi: kirim `laporan.txt`, `cek.jpg`, atau `periksa.jpg` ke Claude; unggah paket revisi dengan nama yang sama agar potongan lama dipakai ulang."]
    open(f"{H}/RINGKAS.md", "w", encoding="utf-8").write("\n".join(badan))
    print("terkumpul:", ", ".join(ada))

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("aksi", choices=["buka", "kerjakan", "kumpulkan"]); ap.add_argument("nama")
    ap.add_argument("--batas", type=int, default=0); ap.add_argument("--sekali", action="store_true")
    a = ap.parse_args()
    if not re.fullmatch(r"[A-Za-z0-9._-]+", a.nama): galat("nama tidak valid")
    {"buka": lambda: buka(a.nama), "kerjakan": lambda: kerjakan(a.nama, a.batas, a.sekali), "kumpulkan": lambda: kumpulkan(a.nama)}[a.aksi]()
