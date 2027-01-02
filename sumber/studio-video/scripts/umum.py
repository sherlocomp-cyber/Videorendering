import glob, json, os, re, shutil, subprocess, sys

def jalan(cmd, **kw):
    cmd = [shutil.which(cmd[0]) or cmd[0], *cmd[1:]]  # Windows: npx dan npm adalah berkas .cmd
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", **kw)
    if r.returncode:
        sys.exit("GAGAL: " + " ".join(map(str, cmd[:6])) + "\n" + (r.stderr or r.stdout)[-2500:])
    return r.stdout

def durasi(f):
    return float(jalan(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).strip())

def punya_audio(f):
    return bool(jalan(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", f]).strip())

def browser():
    """Argumen peramban: WebGL lewat CPU (ruang 3D), plus --browser-executable bila ada Chromium lokal."""
    for pola in ["/opt/pw-browsers/chromium_headless_shell-*/*/headless_shell",
                 "/opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell",
                 os.path.expanduser("~/.cache/ms-playwright/chromium_headless_shell-*/*/*headless*shell")]:
        h = sorted(glob.glob(pola))
        if h:
            return ["--gl=swangle", "--browser-executable=" + h[-1]]
    return ["--gl=swangle"]

def baca(proyek):
    with open(os.path.join(proyek, "src", "proyek.json"), encoding="utf-8") as f:
        return json.load(f)

POLA_BRAND = re.compile(r"^(sfx-.+\.mp3|musik-.+\.mp3|amb-.+\.mp3|opening-3s\.mp4|sherlocomp-opening\.mp4|logo-sherlocomp\.png)$")
AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def daftar_brand():
    f = f"{AKAR}/brand.txt"
    return set(open(f, encoding="utf-8").read().split()) if os.path.exists(f) else set()

def cari_aset(P, nama):
    """Aset brand (logo, opening, musik, sfx) bisa ada di public/ proyek, di brand/ skill,
    atau di folder BRAND_DIR (repo videorendering). Kembalikan path-nya atau None."""
    kand = [f"{P}/public/{nama}", f"{AKAR}/brand/{nama}", f"{AKAR}/brand/audio/{nama}"]
    b = os.environ.get("BRAND_DIR")
    if b: kand += [f"{b}/{nama}", f"{b}/audio/{nama}"]
    hasil = next((k for k in kand if os.path.exists(k)), None)
    # skill tidak terpasang dan brand tidak terlihat: nama aset bawaan dianggap ada (repo yang memastikannya)
    if not hasil and not os.path.isdir(f"{AKAR}/brand") and not b:
        daftar = daftar_brand()  # proyek lama tanpa brand.txt: cukup cocokkan pola nama
        if (nama in daftar) if daftar else POLA_BRAND.match(nama): return "(brand ada di repo)"
    return hasil

def gerbang(teks):
    """Daftar bagian PRODUKSI.md (1-5) yang belum lolos. Bagian 6 diisi sesudah render."""
    bagian = {int(m[1]): m[2] for m in re.finditer(r"^## (\d)\.[^\n]*\n(.*?)(?=^## |\Z)", teks, re.M | re.S)}
    kurang = []
    for n in range(1, 6):
        isi = bagian.get(n, "")
        ok = bool(isi.strip()) and "BELUM" not in isi
        if n in (3, 4):  # tabel: minimal satu baris isi di bawah judul kolom dan garis pemisah
            baris = [b.strip() for b in isi.splitlines() if b.strip().startswith("|")]
            ok = ok and any(b.strip("|-: ") for b in baris[2:])
        if n == 5:  # minimal satu label diisi
            ok = ok and bool(re.sub(r"(Sudah ada|Digambar \(SVG\)|Dari pengguna|Prompt gambar):|[|\s\-]", "", isi))
        if not ok: kurang.append(n)
    return kurang

def baris_concat(f):
    """Satu baris daftar concat ffmpeg; tanda petik di jalur (mis. nama pengguna) di-escape."""
    return "file '" + f.replace("'", "'\\''") + "'\n"
