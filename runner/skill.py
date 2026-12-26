#!/usr/bin/env python3
"""skill.py rapikan|ekstrak   -- mengurus skill studio-video
  rapikan  simpan hanya .skill TERBARU di skill/, hapus .skill lama dan sisa susunan repo lama, commit + push
  ekstrak  tulis BRAND_SKILL ke $GITHUB_ENV: dari sumber/studio-video bila ada, kalau belum dari .skill di skill/"""
import os, shutil, subprocess, sys, tempfile, time, zipfile

LAMA = ["template", "scripts", "brand", "proyek", "gagal", "masuk/.gitkeep", "VERSION", "VERSI", "retensi.json"]  # susunan repo lama

def sh(*a, cek=True):
    return subprocess.run(a, capture_output=True, text=True, check=cek).stdout.strip()

def daftar():
    if not os.path.isdir("skill"): return []
    fs = [f"skill/{f}" for f in os.listdir("skill") if f.lower().endswith(".skill")]
    def waktu(f):
        t = sh("git", "log", "-1", "--format=%ct", "--", f, cek=False)
        return (int(t) if t.isdigit() else int(os.path.getmtime(f)), f)
    return sorted(fs, key=waktu)  # terakhir = terbaru

def rapikan():
    fs = daftar()
    if not fs:
        print("skill/ belum berisi berkas .skill: tidak ada yang dirapikan"); return
    print("skill terbaru:", fs[-1])
    for f in fs[:-1]:
        print("hapus skill lama:", f); sh("git", "rm", "-q", "--", f)
    sh("git", "rm", "-r", "-q", "--ignore-unmatch", "--", *LAMA)
    sh("git", "config", "user.name", "github-actions[bot]")
    sh("git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
    if subprocess.run(["git", "diff", "--cached", "--quiet"]).returncode == 0:
        print("repo sudah rapi"); return
    sh("git", "commit", "-q", "-m", "rapikan: skill terbaru dipakai, sisa lama dihapus [skip ci]")
    cabang = os.environ.get("GITHUB_REF_NAME", "main")
    for i in range(5):
        if subprocess.run(["git", "push", "-q", "origin", f"HEAD:{cabang}"]).returncode == 0: print("terapkan: selesai"); return
        subprocess.run(["git", "pull", "-q", "--rebase", "origin", cabang]); time.sleep(3 + i * 2)
    print("::warning::gagal mendorong perapihan; jalankan ulang workflow")

def pakai(brand, asal):
    vf = os.path.join(os.path.dirname(brand), "VERSI")
    versi = open(vf).read().strip() if os.path.exists(vf) else "?"
    print(f"skill dipakai: {asal} | mesin v{versi} | brand: {brand}")
    if os.environ.get("GITHUB_ENV"):
        with open(os.environ["GITHUB_ENV"], "a") as o: o.write(f"BRAND_SKILL={brand}\n")

def ekstrak():
    sumber = os.path.abspath("sumber/studio-video/brand")
    if os.path.exists(os.path.join(sumber, "logo-sherlocomp.png")):
        pakai(sumber, "sumber/studio-video"); return
    fs = daftar()
    if not fs: sys.exit("::error::tidak ada berkas .skill di folder skill/. Unggah skill studio-video ke skill/ (Add file > Upload files).")
    tujuan = os.path.join(os.environ.get("RUNNER_TEMP") or tempfile.gettempdir(), "skill")
    shutil.rmtree(tujuan, ignore_errors=True); os.makedirs(tujuan)
    with zipfile.ZipFile(fs[-1]) as z:
        for m in z.infolist():
            t = os.path.realpath(os.path.join(tujuan, m.filename))
            if not t.startswith(os.path.realpath(tujuan) + os.sep) and t != os.path.realpath(tujuan): sys.exit(f"::error::jalur tidak aman di .skill: {m.filename}")
        z.extractall(tujuan)
    brand = [r for r, _, fl in os.walk(tujuan) if "logo-sherlocomp.png" in fl and os.path.basename(r) == "brand"]
    if not brand: sys.exit("::error::berkas .skill tidak berisi brand/logo-sherlocomp.png: bukan skill studio-video?")
    pakai(brand[0], fs[-1])

if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] not in ("rapikan", "ekstrak"): sys.exit(__doc__)
    {"rapikan": rapikan, "ekstrak": ekstrak}[sys.argv[1]]()
