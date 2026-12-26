#!/usr/bin/env python3
"""antrean.py temukan | sidik <nama> | selesai <nama> <sidik> | gagal <nama> <sidik>
Mengatur folder jobs/:
  - paket yang gagal diberi penanda jobs/<nama>.gagal dan tidak diulang sampai paket, skill, atau runner berubah
    (Actions > Render video > Run workflow selalu mencoba lagi);
  - paket yang sudah jadi dihapus HANYA bila isinya masih sama dengan yang dirender, supaya revisi yang
    diunggah saat render berjalan tidak ikut terhapus."""
import glob, hashlib, json, os, re, subprocess, sys, time

def bagian(nama):
    return sorted(glob.glob(f"jobs/{nama}.zip.[0-9][0-9][0-9]")) + glob.glob(f"jobs/{nama}.zip")

def hash_berkas(daftar):
    h = hashlib.sha256()
    for f in daftar:
        with open(f, "rb") as s:
            while blok := s.read(1 << 20): h.update(blok)
    return h.hexdigest()

def sidik(nama):
    """isi paket + lingkungan: skill (brand) dan runner"""
    if not bagian(nama): return ""
    return hash_berkas(bagian(nama) + sorted(glob.glob("skill/*.skill")) + sorted(glob.glob("runner/*.py"))
                       + glob.glob("sumber/studio-video/VERSI"))

def temukan():
    fs = os.listdir("jobs") if os.path.isdir("jobs") else []
    semua = sorted({re.sub(r"\.zip(\.001)?$", "", f) for f in fs if re.search(r"\.zip(\.001)?$", f)})
    sah = [n for n in semua if re.fullmatch(r"[A-Za-z0-9._-]+", n)]
    for n in set(semua) - set(sah): print(f"::warning::nama paket tidak valid, dilewati: {n}")
    manual = os.environ.get("GITHUB_EVENT_NAME") == "workflow_dispatch"
    pilih = os.environ.get("PILIH", "").strip()
    if pilih: sah = [n for n in sah if n == pilih]
    jadi = []
    for n in sah:
        p = f"jobs/{n}.gagal"
        if not manual and os.path.exists(p) and open(p).read().strip() == sidik(n):
            print(f"::warning::{n} pernah gagal dan belum berubah, dilewati. Unggah paket baru atau Run workflow.")
        else: jadi.append(n)
    with open(os.environ["GITHUB_OUTPUT"], "a") as o:
        o.write("matriks=" + json.dumps({"job": jadi}) + "\n")
        o.write("ada=" + ("true" if jadi else "false") + "\n")
    print("paket yang akan dirender:", jadi or "tidak ada")

def git(*a, cek=True):
    return subprocess.run(["git", *a], check=cek).returncode

def dorong(ubah, pesan):
    """Terapkan ubahan pada keadaan cabang terbaru, commit, push; ulangi bila kalah cepat."""
    cabang = os.environ.get("GITHUB_REF_NAME", "main")
    git("config", "user.name", "github-actions[bot]")
    git("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
    for _ in range(5):
        git("fetch", "-q", "origin", cabang); git("reset", "-q", "--hard", f"origin/{cabang}")
        ubah()
        if git("diff", "--cached", "--quiet", cek=False) == 0: return
        git("commit", "-q", "-m", pesan + " [skip ci]")
        if git("push", "-q", "origin", f"HEAD:{cabang}", cek=False) == 0: return
        time.sleep(3)
    print("::warning::gagal memperbarui jobs/, periksa manual")

def selesai(nama, lama):
    def ubah():
        if sidik(nama) != lama:
            print(f"::notice::jobs/{nama} berubah selama render, tidak dihapus"); return
        git("rm", "-q", "--ignore-unmatch", "--", *bagian(nama), f"jobs/{nama}.gagal")
    dorong(ubah, f"selesai: {nama}")

def gagal(nama, lama):
    def ubah():
        if not lama or sidik(nama) != lama: return  # sudah diganti: biarkan versi baru dicoba
        with open(f"jobs/{nama}.gagal", "w") as o: o.write(lama + "\n")
        git("add", "--", f"jobs/{nama}.gagal")
    dorong(ubah, f"gagal: {nama}")

if __name__ == "__main__":
    a = sys.argv[1:]
    if a == ["temukan"]: temukan()
    elif len(a) == 2 and a[0] == "sidik": print(sidik(a[1]))
    elif len(a) == 3 and a[0] in ("selesai", "gagal"): {"selesai": selesai, "gagal": gagal}[a[0]](a[1], a[2])
    else: sys.exit(__doc__)
