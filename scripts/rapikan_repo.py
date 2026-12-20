#!/usr/bin/env python3
"""rapikan_repo.py -- merapikan repo Videorendering (SHERLOCOMP).

Bawaan: hanya LAPORAN (tidak mengubah apa pun). Tambahkan --terapkan untuk benar-benar merapikan.
Cara termudah (HP/PC): tab Actions > Rapikan repo > Run workflow (lihat .github/workflows/rapikan.yml).
Manual di komputer (Python 3 + git, dari folder akar hasil `git clone`):

    python scripts/rapikan_repo.py                      # laporan saja
    python scripts/rapikan_repo.py --terapkan           # rapikan + commit
    python scripts/rapikan_repo.py --terapkan --push    # rapikan + commit + push
    python scripts/rapikan_repo.py --terapkan --hapus-masuk --hapus-proyek --gc --push

Yang dikerjakan
  1. Sampah yang ikut ter-commit (__pycache__, node_modules, .bundle, out/, hasil/, *.pyc, .DS_Store, ...)
     dikeluarkan dari git (file di komputer Anda tidak dihapus).
  2. gagal/  : berkas lebih tua dari --umur-gagal hari (bawaan 14) dihapus.
  3. masuk/  : zip yang menggantung lebih dari --umur-masuk hari (bawaan 3) dilaporkan; dihapus dengan --hapus-masuk.
  4. proyek/ : folder yang tidak berubah lebih dari --umur-proyek hari (bawaan 60) dilaporkan; dihapus dengan --hapus-proyek.
  5. .gitignore dilengkapi agar sampah tidak ter-commit lagi.
  6. Melaporkan berkas besar (> --besar MB) dan blob besar di riwayat git (tidak menulis ulang riwayat).
  7. --gc : git gc untuk mengecilkan folder .git lokal.   --rilis : memicu workflow "Bersihkan rilis lama" (butuh gh).

Riwayat git tidak pernah ditulis ulang. Berkas yang dihapus masih bisa dikembalikan dari riwayat (git log / git checkout).
"""
import argparse, fnmatch, os, shutil, subprocess, sys, time

SAMPAH_DIR = {"__pycache__", "node_modules", ".bundle", "out", "hasil", ".cek", ".pytest_cache", ".venv"}
SAMPAH_POLA = ["*.pyc", "*.pyo", ".DS_Store", "Thumbs.db", "*.tmp", "*.swp", "*.tmp.mp3", ".dirapikan"]
GITIGNORE = ["__pycache__/", "*.pyc", "node_modules/", ".bundle/", "out/", "hasil/", ".cek/", ".venv/",
             ".DS_Store", "Thumbs.db", "*.tmp", "*.swp", "brand/audio/.dirapikan"]
HARI = 86400


def git(*a, cek=True, masuk=None):
    r = subprocess.run(["git", *a], capture_output=True, text=True, input=masuk)
    if cek and r.returncode:
        sys.exit(f"GAGAL git {' '.join(a[:3])}: {(r.stderr or r.stdout).strip()[-400:]}")
    return r.stdout


def mb(n): return f"{n / 1e6:.1f} MB"


def umur_hari(path):
    t = git("log", "-1", "--format=%ct", "--", path, cek=False).strip()
    return (time.time() - int(t)) / HARI if t.isdigit() else 0


def main():
    ap = argparse.ArgumentParser(description="Rapikan repo Videorendering")
    ap.add_argument("--terapkan", action="store_true", help="benar-benar mengubah (bawaan: hanya laporan)")
    ap.add_argument("--push", action="store_true", help="push setelah commit")
    ap.add_argument("--hapus-masuk", action="store_true", help="hapus zip menggantung di masuk/")
    ap.add_argument("--hapus-proyek", action="store_true", help="hapus folder proyek/ yang lama")
    ap.add_argument("--umur-gagal", type=float, default=14)
    ap.add_argument("--umur-masuk", type=float, default=3)
    ap.add_argument("--umur-proyek", type=float, default=60)
    ap.add_argument("--besar", type=float, default=20, help="batas MB untuk laporan berkas besar")
    ap.add_argument("--gc", action="store_true", help="git gc setelah merapikan")
    ap.add_argument("--rilis", action="store_true", help="picu workflow bersih.yml lewat gh")
    ap.add_argument("--paksa", action="store_true", help="lanjut walau ada perubahan yang belum di-commit")
    a = ap.parse_args()

    akar = git("rev-parse", "--show-toplevel", cek=False).strip()
    if not akar: sys.exit("Bukan repo git. Jalankan dari folder hasil `git clone`.")
    os.chdir(akar)
    if a.terapkan and not a.paksa and git("status", "--porcelain", "--untracked-files=no").strip():
        sys.exit("Ada perubahan yang belum di-commit. Commit/stash dulu, atau pakai --paksa.")
    print(f"Repo: {akar}  |  mode: {'TERAPKAN' if a.terapkan else 'LAPORAN (tidak mengubah apa pun)'}\n")

    berkas = [f for f in git("ls-files", "-z").split("\0") if f]
    ada = lambda f: os.path.exists(f)
    ukuran = lambda f: os.path.getsize(f) if ada(f) else 0

    # 1. sampah yang ter-commit
    sampah = [f for f in berkas if any(p in SAMPAH_DIR for p in f.split("/")[:-1])
              or any(fnmatch.fnmatch(os.path.basename(f), p) for p in SAMPAH_POLA)]
    # 2-4. folder kerja
    gagal = [f for f in berkas if f.startswith("gagal/") and not f.endswith(".gitkeep") and umur_hari(f) > a.umur_gagal]
    masuk = [f for f in berkas if f.startswith("masuk/") and f.endswith((".zip", ".001")) and umur_hari(f) > a.umur_masuk]
    proyek = {}
    for f in berkas:
        p = f.split("/")
        if len(p) > 2 and p[0] == "proyek": proyek.setdefault(p[1], []).append(f)
    proyek_lama = {n: fs for n, fs in proyek.items() if min(umur_hari(f) for f in fs[:50]) > a.umur_proyek}

    def bagian(judul, daftar, catatan=""):
        print(f"== {judul}: {len(daftar)} berkas {catatan}")
        for f in daftar[:12]: print(f"   - {f}  ({mb(ukuran(f))})")
        if len(daftar) > 12: print(f"   ... dan {len(daftar) - 12} lagi")
        print()

    bagian("Sampah ter-commit", sampah, "-> dikeluarkan dari git")
    bagian(f"gagal/ lebih tua dari {a.umur_gagal:g} hari", gagal, "-> dihapus")
    bagian(f"masuk/ menggantung > {a.umur_masuk:g} hari", masuk, "-> dihapus hanya dengan --hapus-masuk (mungkin render belum jalan: cek tab Actions)")
    print(f"== proyek/ tidak berubah > {a.umur_proyek:g} hari: {len(proyek_lama)} folder -> dihapus hanya dengan --hapus-proyek")
    for n, fs in list(proyek_lama.items())[:12]: print(f"   - proyek/{n}/  ({len(fs)} berkas)")
    print()
    besar = sorted(((ukuran(f), f) for f in berkas if ukuran(f) > a.besar * 1e6), reverse=True)
    print(f"== Berkas besar (> {a.besar:g} MB) di pohon sekarang: {len(besar)}")
    for s, f in besar[:10]: print(f"   - {f}  ({mb(s)})")
    print()

    # riwayat: blob besar (hanya laporan)
    objs = git("rev-list", "--objects", "--all", cek=False)
    info = git("cat-file", "--batch-check=%(objecttype) %(objectsize) %(rest)", cek=False, masuk=objs)
    blob = sorted(((int(p[1]), p[2] if len(p) > 2 else "?") for p in (l.split(" ", 2) for l in info.splitlines())
                   if p[0] == "blob" and int(p[1]) > 5e6), reverse=True)
    print(f"== Blob besar (> 5 MB) di riwayat git: {len(blob)} (tidak dihapus; menulis ulang riwayat butuh git-filter-repo)")
    for s, f in blob[:8]: print(f"   - {f}  ({mb(s)})")
    print("\nUkuran repo lokal:\n" + git("count-objects", "-vH", cek=False))

    gi = open(".gitignore", encoding="utf-8").read().splitlines() if ada(".gitignore") else []
    kurang = [g for g in GITIGNORE if g not in gi]
    print(f".gitignore: {len(kurang)} aturan akan ditambahkan" + (f" ({', '.join(kurang)})" if kurang else ""))

    if not a.terapkan:
        print("\nIni hanya laporan. Jalankan ulang dengan --terapkan untuk merapikan.")
        return

    # ---- terapkan ----
    if sampah: git("rm", "-r", "-q", "--cached", "--ignore-unmatch", "--", *sampah)
    hapus = list(gagal) + (list(masuk) if a.hapus_masuk else []) + [f for fs in (proyek_lama.values() if a.hapus_proyek else []) for f in fs]
    for i in range(0, len(hapus), 200): git("rm", "-r", "-q", "-f", "--ignore-unmatch", "--", *hapus[i:i + 200])
    if kurang:
        with open(".gitignore", "a", encoding="utf-8") as f:
            f.write(("\n" if gi and gi[-1] else "") + "\n".join(kurang) + "\n")
        git("add", ".gitignore")
    if not git("diff", "--cached", "--name-only").strip():
        print("\nTidak ada yang perlu dirapikan.")
    else:
        git("commit", "-q", "-m", "rapikan repo: keluarkan sampah, bersihkan gagal/ lama, lengkapi .gitignore [skip ci]")
        print("\nCommit dibuat.")
        if a.push:
            git("pull", "--rebase", "-q"); git("push", "-q"); print("Push selesai.")
        else:
            print("Belum di-push. Jalankan `git push` bila sudah yakin (atau ulangi dengan --push).")
    if a.gc:
        git("reflog", "expire", "--expire=now", "--all", cek=False); git("gc", "-q", "--prune=now")
        print("git gc selesai:\n" + git("count-objects", "-vH", cek=False))
    if a.rilis:
        if shutil.which("gh"):
            subprocess.run(["gh", "workflow", "run", "bersih.yml"]); print("Workflow 'Bersihkan rilis lama' dipicu.")
        else:
            print("gh tidak terpasang: jalankan manual di tab Actions > Bersihkan rilis lama > Run workflow.")


if __name__ == "__main__":
    main()
