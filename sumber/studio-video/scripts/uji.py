#!/usr/bin/env python3
"""uji.py [folder-skill]  -- uji regresi skill (tanpa npm/render). Keluar 1 bila ada GAGAL."""
import glob, json, os, re, shutil, subprocess, sys, tempfile, zipfile
S = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), ".."))
gagal = []; T = tempfile.mkdtemp(); P = f"{T}/p"
env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1")
def run(*a, cwd=None): return subprocess.run([sys.executable, *a], cwd=cwd, env=env, capture_output=True, text=True)
def baca(f): return open(f, encoding="utf-8").read()
def lapor(k, ok, ket): ok or gagal.append(k); print(("LULUS " if ok else "GAGAL ") + k + " " + ket)
def proyek():
    shutil.rmtree(P, ignore_errors=True); r = run(f"{S}/scripts/siapkan.py", P)
    if r.returncode: sys.exit(r.stderr)

proyek(); r = run("scripts/naskah.py", ".", cwd=P)
lapor("A1", "[00:03-" in r.stdout, "naskah mulai 00:03 (opening 3 detik)")
proyek(); f = f"{P}/PRODUKSI.md"
s = baca(f).split("## 3.")
open(f, "w", encoding="utf-8").write(s[0].replace("BELUM", "x") + "## 3." + s[1])
r = run("scripts/paket.py", ".", f"{T}/u.zip", cwd=P)
lapor("A2", r.returncode != 0, "paket ditolak bila bagian 3-5 kosong")
r = run("scripts/paket.py", ".", f"{T}/u.zip", "--paksa", cwd=P)
m = json.loads(zipfile.ZipFile(f"{T}/u.zip").read("JOB.json"))["mesin"]
lapor("A3", m == baca(f"{S}/VERSI").strip(), f"JOB.json mesin={m}")
d = json.loads(baca(f"{P}/src/proyek.json")); d["adegan"][0]["sfx"] = "tidakada"
open(f"{P}/src/proyek.json", "w", encoding="utf-8").write(json.dumps(d))
r = run("scripts/cek.py", ".", "--statis", cwd=P)
lapor("A4", r.returncode != 0, "sfx palsu ditolak dari folder proyek")

proyek()
open(f"{P}/public/produk.jpg", "wb").write(b"x")  # pengganti foto barang untuk contoh/promosi.json
for f in [f"{S}/template/src/proyek.json", *sorted(glob.glob(f"{S}/contoh/*.json"))]:
    shutil.copy(f, f"{P}/src/proyek.json"); r = run("scripts/cek.py", ".", "--statis", cwd=P)
    n = r.stdout.count("SARAN")
    lapor("B1", r.returncode == 0 and n == 0, f"{os.path.basename(f)}: {n} SARAN")
lapor("B2", "Hanya dua tokoh" not in baca(f"{S}/references/gaya.md"), "gaya.md selaras dengan sherlocomp")
lapor("B3", not any("foto-realistis" in baca(f) for f in [f"{S}/SKILL.md", *glob.glob(f"{S}/references/*.md")]), "istilah foto-realistis selaras")
v = baca(f"{S}/VERSI").strip(); c = re.search(r"## v([\d.]+)", baca(f"{S}/CHANGELOG.md"))[1]
pv = json.loads(baca(f"{S}/template/package.json"))["version"]
lock = json.loads(baca(f"{S}/template/package-lock.json"))["version"]
lapor("B5", v == c and pv == lock == v + ".0", f"VERSI={v} changelog={c} package={pv} lock={lock}")
lapor("E1", not os.path.isdir(f"{S}/aset-sumber"), "aset-sumber di luar paket skill")
proyek(); d = json.loads(baca(f"{P}/src/proyek.json")); d["adegan"][1]["salah"] = "x" * 40
open(f"{P}/src/proyek.json", "w", encoding="utf-8").write(json.dumps(d))
lapor("E4", "agar muat" in run("scripts/cek.py", ".", "--statis", cwd=P).stdout, "teks kepanjangan diberi SARAN")
ft = baca(f"{S}/template/src/fotoTokoh.tsx")
lapor("E5", "senang: {p: 'ide', d: 'jempol2'}" in ft and "senang: 'p-seru'" not in ft, "pose senang ramah, tanpa tanda seru")
sr = baca(f"{S}/template/src/suasana.tsx") + baca(f"{S}/template/src/hidup.tsx")
lapor("E6", not any(x in sr for x in ("#ffdf9a", "255,214,150", "255,230,180")), "cahaya latar netral, tidak kekuningan")
proyek(); open(f"{P}/src/tinta.tsx", "w").write("lama"); open(f"{P}/src/custom.tsx", "a").write("// milikku")
milik = baca(f"{P}/src/proyek.json"); r = run(f"{S}/scripts/siapkan.py", P, "--perbarui-mesin")
lapor("E7", r.returncode == 0 and baca(f"{P}/src/tinta.tsx") == baca(f"{S}/template/src/tinta.tsx") and "milikku" in baca(f"{P}/src/custom.tsx") and baca(f"{P}/src/proyek.json") == milik, "perbarui-mesin mengganti mesin, isi proyek utuh")
proyek(); d = json.loads(baca(f"{S}/contoh/promosi.json")); open(f"{P}/public/produk.jpg", "wb").write(b"x")
def cek_promo(x):
    open(f"{P}/src/proyek.json", "w", encoding="utf-8").write(json.dumps(x)); r = run("scripts/cek.py", ".", "--statis", cwd=P); return r.returncode, r.stdout + r.stderr
rc, o = cek_promo(dict(d, promosi={"kategori": "elektronik"}))
lapor("P1", rc != 0 and "hubungan" in o, "promosi tanpa keterangan hubungan ditolak")
rc, o = cek_promo(dict(d, adegan=[a for a in d["adegan"] if a["jenis"] != "produk"]))
lapor("P2", rc != 0, "promosi tanpa barang asli ditolak")
rc, o = cek_promo(dict(d, promosi={"kategori": "suplemen", "hubungan": "affiliate"}))
lapor("P3", rc != 0 and "izinEdar" in o, "suplemen tanpa izin edar ditolak")
e = json.loads(json.dumps(d)); e["adegan"][0]["sub"] = "Paling ampuh, dijamin."
rc, o = cek_promo(e); lapor("P4", rc == 0 and o.count("klaim/desakan") == 3, "klaim berlebihan diberi SARAN")
r = run("scripts/naskah.py", ".", cwd=P); lapor("P5", r.returncode == 0, "naskah.py jalan untuk proyek promosi")
proyek(); d = json.loads(baca(f"{S}/contoh/bukti3d.json"))
def cek_b(ubah):
    x = json.loads(json.dumps(d)); ubah(x)
    open(f"{P}/src/proyek.json", "w", encoding="utf-8").write(json.dumps(x)); return run("scripts/cek.py", ".", "--statis", cwd=P).returncode
lapor("K1", cek_b(lambda x: x["adegan"][1]["bukti"].update(jam="25:00")) != 0, "jam di luar 24 jam ditolak")
lapor("K2", cek_b(lambda x: x["adegan"][2].update(titik=[{"label": "A"}])) != 0, "peta satu titik ditolak")
lapor("K3", cek_b(lambda x: x["adegan"][1].update(kamera="putar")) != 0, "kamera tak dikenal ditolak")
lapor("K4", cek_b(lambda x: x["adegan"][3]["janggal"][0].update(baris=9)) != 0, "dokumen: nomor baris di luar isi ditolak")
lapor("K5", cek_b(lambda x: x["adegan"][3].update(selesai=x["adegan"][3]["mulai"] + 4)) != 0, "dokumen: durasi terlalu pendek ditolak")
lapor("K6", cek_b(lambda x: x["adegan"][2].update(fokus=[2, 0])) != 0, "fokus di luar layar ditolak")
lapor("K7", cek_b(lambda x: x["adegan"][2].update(transisi="putar")) != 0, "transisi tak dikenal ditolak")
lapor("L1", cek_b(lambda x: x["adegan"][2].update(latar="bulan")) != 0, "latar tak dikenal ditolak")
lapor("L2", cek_b(lambda x: x["adegan"][2].update(panel="neon")) != 0, "panel tak dikenal ditolak")
lapor("L3", cek_b(lambda x: (x["adegan"][1].update(latar="digital", transisi="fokus"), x["adegan"][4].update(panel="arsip"))) == 0, "latar, transisi, panel baru diterima")
if shutil.which("node"):
    js = """import {latarUntuk as L, transisiUntuk as T} from './pilihVisual.ts';
const ad = Array.from({length: 12}, () => ({jenis: 'teks'}));
const t = ad.map((_, i) => T(ad, i));
console.log(JSON.stringify([L({jenis: 'grafik'}), L({jenis: 'peta'}), L({jenis: 'teks'}), L({jenis: 'teks', latar: 'malam'}), t.every((x, i) => i < 2 || x !== t[i - 1]), T([{jenis: 'jam'}, {jenis: 'teks'}], 1), T([{}, {transisi: 'biasa'}], 1)]))"""
    shutil.copy(f"{S}/template/src/pilihVisual.ts", f"{T}/pilihVisual.ts"); open(f"{T}/u.mts", "w").write(js)
    r = subprocess.run(["node", "--experimental-strip-types", f"{T}/u.mts"], capture_output=True, text=True)
    if "bad option" not in r.stderr:  # node lama tanpa strip-types dilewati
        lapor("L4", r.stdout.strip() == '["digital","bukti","kantor","malam",true,"selam","sapu"]', f"sutradara otomatis {r.stdout.strip() or r.stderr[-200:]}")
sys.path.insert(0, f"{S}/scripts"); sys.dont_write_bytecode = True
if shutil.which("node"):  # pemilih sudut ruang tidak boleh berlipat ganda pada video panjang
    shutil.copy(f"{S}/template/src/pilihVisual.ts", f"{T}/pilihVisual.ts")
    open(f"{T}/r.mts", "w").write("""import {stasiunUntuk as S} from './pilihVisual.ts';
const ad = Array.from({length: 300}, () => ({jenis: 'teks'}));
console.log(ad.map((_, i) => S(ad, i)).slice(0, 7).join())""")
    try:
        r = subprocess.run(["node", "--experimental-strip-types", f"{T}/r.mts"], capture_output=True, text=True, timeout=20)
        if "bad option" not in r.stderr:
            lapor("R1", r.stdout.strip() == "meja,meja,meja,papan,meja,meja,papan", "300 adegan: sudut ruang dihitung cepat")
    except subprocess.TimeoutExpired:
        lapor("R1", False, "300 adegan: sudut ruang dihitung cepat (lewat 20 detik)")
import umum
apos = f"{T}/Bu'Ani"; os.makedirs(apos, exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=s=64x64:d=0.2", f"{apos}/001.mp4"], check=True)
open(f"{apos}/daftar.txt", "w", encoding="utf-8").write(umum.baris_concat(f"{apos}/001.mp4") if hasattr(umum, "baris_concat") else f"file '{apos}/001.mp4'\n")
r = subprocess.run(["ffmpeg", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{apos}/daftar.txt", "-f", "null", "-"], capture_output=True)
lapor("R2", r.returncode == 0, "folder bertanda petik tetap bisa digabung")
import sutradara, nilai
contoh = [json.loads(baca(f))  for f in sorted(glob.glob(f"{S}/contoh/*.json"))]
acak = [{"jenis": j, **({"ilustrasi": "ssd"} if j == "judul" else {})} for j in "pembuka teks grafik jam teks banding judul judul kutipan teks teks teks penutup".split()]
if shutil.which("node"):
    shutil.copy(f"{S}/template/src/pilihVisual.ts", f"{T}/pilihVisual.ts")
    proyeks = contoh + [{"adegan": acak, "mode": "tutorial"}]
    open(f"{T}/q.json", "w").write(json.dumps(proyeks))
    open(f"{T}/q.mts", "w").write("""import {readFileSync} from 'fs'; import {latarUntuk as L, transisiUntuk as R} from './pilihVisual.ts';
console.log(JSON.stringify(JSON.parse(readFileSync(new URL('./q.json', import.meta.url), 'utf8')).map((p) => p.adegan.map((a, i) => [L(a, p), R(p.adegan, i)]))))""")
    r = subprocess.run(["node", "--experimental-strip-types", f"{T}/q.mts"], capture_output=True, text=True)
    if "bad option" not in r.stderr:
        py = [[[sutradara.latar(a, p), sutradara.transisi(p["adegan"], i)] for i, a in enumerate(p["adegan"])] for p in proyeks]
        lapor("L5", r.returncode == 0 and json.loads(r.stdout) == py, "pemilih Python sama dengan pemilih video")
lapor("N1", all(0 <= v <= 1 for p in contoh for v in nilai.nilai(p).values()), "nilai mutu 0-10")
from pilih import saran
h = saran(["Saksi itu keliru?", "Saksi bilang jam 21.00.", "Kamera merekam pukul 22.15.", "Baca notanya baik-baik.", "Tulis di komentar."])
lapor("V1", h == ["pembuka", None, "jam", "dokumen", "penutup"], f"pilih visual dari narasi: {h}")
h = saran(["Awas.", "Harganya Rp25.000 saja.", "Lihat nota ini.", "Ada surat lain.", "Halo semuanya."])
lapor("V2", h == ["pembuka", None, "dokumen", None, None], f"tanpa tebakan paksa dan tanpa jenis detektif berulang: {h}")
proyek(); d = json.loads(baca(f"{S}/contoh/bukti3d.json"))
def cek_t(tambah):
    x = json.loads(json.dumps(d)); x["adegan"][1].update(tambah)
    open(f"{P}/src/proyek.json", "w", encoding="utf-8").write(json.dumps(x)); r = run("scripts/cek.py", ".", "--statis", cwd=P); return r.returncode, r.stdout
lapor("T1", cek_t({"jenis": "tombol", "tombol": []})[0] != 0, "tombol kosong ditolak")
lapor("T2", cek_t({"jenis": "laptop", "layar": []})[0] != 0, "laptop tanpa layar ditolak")
lapor("T3", "tidak dikenal, tampil" in cek_t({"ilustrasi": "tidakada"})[1] and "tidak dikenal, tampil" not in cek_t({"ilustrasi": "ssd"})[1], "nama ilustrasi diperiksa")
for u in ("uji_cache.py", "uji_antrean.py"):
    r = run(f"{S}/scripts/{u}", S); lapor(u, r.returncode == 0 and "GAGAL" not in r.stdout, f"LULUS={r.stdout.count('LULUS')}")
shutil.rmtree(T); sys.exit(1 if gagal else 0)
