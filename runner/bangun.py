#!/usr/bin/env python3
"""bangun.py impor|paket
  impor  bongkar .skill terbaru di skill/ menjadi sumber/studio-video (menimpa)
  paket  selaraskan versi/catatan, jalankan uji.py, lalu bungkus menjadi dist/studio-video.skill dan .zip"""
import json, os, re, shutil, subprocess, sys, tempfile, zipfile
from skill import daftar

S = "sumber/studio-video"

def versi(d):
    try: return tuple(int(x) for x in open(f"{d}/VERSI").read().strip().lstrip("v").split("."))
    except Exception: return ()

def impor():
    fs = daftar()
    if not fs: sys.exit("::error::tidak ada .skill di skill/")
    t = tempfile.mkdtemp()
    with zipfile.ZipFile(fs[-1]) as z: z.extractall(t)  # zipfile membuang '..' dan jalur absolut
    akar = [r for r, _, fl in os.walk(t) if "SKILL.md" in fl]
    if not akar: sys.exit("::error::SKILL.md tidak ditemukan")
    a = min(akar, key=len)
    if os.path.isdir(S) and versi(a) < versi(S):
        sys.exit(f"::error::{fs[-1]} lebih lama {versi(a)} dari sumber {versi(S)}; tidak ditimpa")
    shutil.rmtree(S, ignore_errors=True)
    shutil.copytree(a, S)
    print("diimpor:", fs[-1], versi(S))

def siapkan_rilis():
    """Catatan rilis, nomor versi, dan paket pemasangan repo diselaraskan otomatis."""
    v = open(f"{S}/VERSI").read().strip()
    if os.path.exists(f"{S}/BARU.md"):
        baru = open(f"{S}/BARU.md", encoding="utf-8").read().strip()
        lama = open(f"{S}/CHANGELOG.md", encoding="utf-8").read()
        if baru.splitlines()[0] not in lama:
            open(f"{S}/CHANGELOG.md", "w", encoding="utf-8").write(baru + "\n\n" + lama)
    for f in ("package.json", "package-lock.json"):
        p = f"{S}/template/{f}"
        t = open(p, encoding="utf-8").read()
        n = 2 if "lock" in f else 1  # hanya versi proyek, bukan versi pustaka
        t = re.sub(r'("version"\s*:\s*")[^"]*(")', lambda m: m[1] + v + ".0" * (2 - v.count(".")) + m[2], t, count=n)
        open(p, "w", encoding="utf-8").write(t)
    for f in ("runner/skill.py", "runner/bangun.py", "runner/antrean.py", "runner/jalankan.py",
              ".github/workflows/render.yml", ".github/workflows/skill.yml", ".github/workflows/bersih.yml"):
        if os.path.exists(f):
            os.makedirs(os.path.dirname(f"{S}/repo/{f}"), exist_ok=True)
            shutil.copy(f, f"{S}/repo/{f}")

def uji():
    r = subprocess.run([sys.executable, f"{S}/scripts/uji.py"], env=dict(os.environ, PYTHONDONTWRITEBYTECODE="1"))
    if r.returncode: sys.exit("::error::uji.py GAGAL: rilis tidak diterbitkan")

def simpan():
    if not os.environ.get("GITHUB_ACTIONS"): return
    def git(*a): subprocess.run(["git", "-c", "user.name=github-actions[bot]",
        "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com", *a], check=True)
    git("add", "-A", "-f", S)
    if subprocess.run(["git", "diff", "--cached", "--quiet"]).returncode:
        cabang = os.environ.get("GITHUB_REF_NAME", "main")
        git("commit", "-q", "-m", "selaraskan rilis skill [skip ci]")
        git("pull", "-q", "--rebase", "origin", cabang)
        git("push", "-q", "origin", f"HEAD:{cabang}")

def paket():
    siapkan_rilis()
    uji()
    teks = open(f"{S}/SKILL.md", encoding="utf-8").read()
    if not teks.startswith("---") or "name:" not in teks or "description:" not in teks:
        sys.exit("::error::frontmatter SKILL.md rusak")
    berkas = []
    for r, ds, fl in os.walk(S):
        ds[:] = [d for d in ds if d not in ("__pycache__", "node_modules")]
        for f in fl:
            p = os.path.join(r, f)
            if f.endswith(".py"): compile(open(p, encoding="utf-8").read(), p, "exec")
            if f.endswith(".json"): json.load(open(p, encoding="utf-8"))
            berkas.append(p)
    os.makedirs("dist", exist_ok=True)
    with zipfile.ZipFile("dist/studio-video.skill", "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(berkas): z.write(p, os.path.relpath(p, "sumber"))
    shutil.copy("dist/studio-video.skill", "dist/studio-video.zip")
    simpan()
    print(f"{len(berkas)} berkas, versi {versi(S)}")

if __name__ == "__main__":
    {"impor": impor, "paket": paket}[sys.argv[1]]()
