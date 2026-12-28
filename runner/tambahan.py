#!/usr/bin/env python3
"""tambahan.py  -- pindahkan berkas unggahan manual di tambahan/ ke sumber/studio-video.
Tujuan: baris "nama -> jalur" di tambahan/TUJUAN.txt; tanpa baris itu, menimpa berkas bernama sama (bila hanya satu).
Berkas terpecah nama.001, nama.002, ... digabung. Penghapusan baru di-commit bangun.py bila uji lulus."""
import glob, json, os, re, shutil, subprocess, sys, zipfile

S, T = "sumber/studio-video", "tambahan"

def tambal():
    """sumber/tambalan.json = [{"berkas", "cari", "ganti"}]: ubah sebagian berkas besar tanpa menulis ulang seluruhnya."""
    f = "sumber/tambalan.json"
    if not os.path.exists(f): return
    for x in json.load(open(f, encoding="utf-8")):
        p = os.path.normpath(os.path.join(S, x["berkas"]))
        if not p.startswith(S + os.sep): sys.exit(f"::error::tambalan di luar skill: {x['berkas']}")
        t = open(p, encoding="utf-8").read()
        if t.count(x["cari"]) != 1: sys.exit(f"::error::tambalan {x['berkas']}: teks yang dicari muncul {t.count(x['cari'])} kali")
        open(p, "w", encoding="utf-8").write(t.replace(x["cari"], x["ganti"]))
        print("ditambal:", x["berkas"])
    subprocess.run(["git", "rm", "-q", "-f", "--", f], check=True)

def versi(t):
    return tuple(int(x) for x in t.strip().lstrip("v").split("."))

def pasang_paket():
    """tambahan/paket-repo*.zip berisi jalur dari akar repo (runner/..., sumber/...): tiap berkas ke tempatnya.
    Di-commit oleh bangun.py hanya bila uji lulus. .github/ tidak bisa ditulis token Actions, jadi dilewati."""
    for zf in sorted(glob.glob(f"{T}/paket-repo*.zip")):
        with zipfile.ZipFile(zf) as z:
            isi = [m for m in z.infolist() if not m.is_dir()]
            for m in isi:
                n = m.filename
                if n.startswith(".github/"): continue
                if os.path.normpath(n) != n or not n.startswith(("runner/", "sumber/")):
                    sys.exit(f"::error::{zf}: jalur tidak diizinkan: {n}")
                if n == f"{S}/VERSI" and os.path.exists(n) and versi(z.read(m).decode()) < versi(open(n).read()):
                    sys.exit(f"::error::{zf} lebih lama dari sumber di repo; tidak dipasang")
            for m in isi:
                n = m.filename
                if n.startswith(".github/"):
                    print(f"::warning::{n} harus diunggah manual ke folder .github/workflows"); continue
                os.makedirs(os.path.dirname(n), exist_ok=True)
                with open(n, "wb") as o: o.write(z.read(m))
                subprocess.run(["git", "add", "-f", "--", n], check=True)
                print("dipasang:", n)
        subprocess.run(["git", "rm", "-q", "-f", "--", zf], check=True)

PELAT = ("T01-kayu", "T02-dinding", "T03-gabus", "T04-kulit", "K01-london")
BENDA = ("ampul berkas bukti catatan jam kaca kamera laptop lentera map panel peta pipa rahasia seru sidik tanya "
         "target tas teropong topi").split()
TEMBUS = ("p-",)  # wajib berlatar transparan (atau magenta polos)

def pasang_ruang():
    """tambahan/T01-kayu.png dst. (hasil Google Flow) -> template/ruang/*.webp yang ringan."""
    if not os.path.isdir(T): return
    nama_sah = {*PELAT, *("p-" + b for b in BENDA)}
    berkas = [f for f in sorted(os.listdir(T))
              if os.path.splitext(f)[0] in nama_sah and os.path.splitext(f)[1].lower() in (".png", ".jpg", ".jpeg", ".webp")]
    if not berkas: return
    try:
        from PIL import Image
    except ImportError:
        subprocess.run([sys.executable, "-m", "pip", "install", "-q", "pillow"], check=True)
        from PIL import Image
    os.makedirs(f"{S}/template/ruang", exist_ok=True)
    for f in berkas:
        n = os.path.splitext(f)[0]
        g = Image.open(f"{T}/{f}").convert("RGBA")
        if n.startswith(TEMBUS):
            if g.getchannel("A").getextrema()[0] == 255:  # tidak transparan: buang latar magenta
                g.putdata([(r, v, b, 0) if r > 180 and b > 180 and v < 90 else (r, v, b, a) for r, v, b, a in g.getdata()])
            if g.getchannel("A").getextrema()[0] == 255:
                sys.exit(f"::error::{f}: latarnya tidak transparan dan bukan magenta polos")
        if n.startswith("p-"):
            g = g.crop(g.getchannel("A").point(lambda a: 255 if a > 12 else 0).getbbox())
            g.thumbnail((720, 720), Image.LANCZOS)
        else:
            g.thumbnail((2048, 2048) if n.startswith("K") else (1024, 1024), Image.LANCZOS)
            g = g.convert("RGB")
        g.save(f"{S}/template/ruang/{n}.webp", quality=86, method=6)
        subprocess.run(["git", "rm", "-q", "-f", "--", f"{T}/{f}"], check=True)
        print("ruang:", f)

def main():
    pasang_paket()
    tambal()
    pasang_ruang()
    os.makedirs(f"{S}/repo/runner", exist_ok=True)
    shutil.copy(__file__, f"{S}/repo/runner/tambahan.py")
    if not os.path.isdir(T): return
    peta = {}
    if os.path.exists(f"{T}/TUJUAN.txt"):
        for b in open(f"{T}/TUJUAN.txt", encoding="utf-8"):
            if "->" in b and not b.startswith("#"):
                n, j = b.split("->", 1); peta[n.strip()] = j.strip()
    grup = {}
    for f in sorted(os.listdir(T)):
        if f in ("BACA.md", "TUJUAN.txt"): continue
        grup.setdefault(re.sub(r"\.\d{3}$", "", f), []).append(f"{T}/{f}")
    for nama, bagian in grup.items():
        tujuan = peta.get(nama)
        if not tujuan:
            sama = [os.path.relpath(os.path.join(r, nama), S) for r, _, fl in os.walk(S) if nama in fl]
            if len(sama) != 1: sys.exit(f"::error::{nama}: tulis tujuannya di tambahan/TUJUAN.txt (nama sama ditemukan: {len(sama)})")
            tujuan = sama[0]
        p = os.path.normpath(os.path.join(S, tujuan))
        if not p.startswith(S + os.sep): sys.exit(f"::error::tujuan di luar skill: {tujuan}")
        nomor = [int(b[-3:]) for b in bagian if re.search(r"\.\d{3}$", b)]
        if nomor and nomor != list(range(1, len(bagian) + 1)): sys.exit(f"::error::{nama}: potongan belum lengkap")
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "wb") as out:
            for b in bagian:
                with open(b, "rb") as i: shutil.copyfileobj(i, out)
        subprocess.run(["git", "rm", "-q", "-f", "--", *bagian], check=True)
        print("dipasang:", nama, "->", tujuan)

if __name__ == "__main__":
    main()
