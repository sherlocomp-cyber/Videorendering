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
sys.path.insert(0, f"{S}/scripts"); sys.dont_write_bytecode = True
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
