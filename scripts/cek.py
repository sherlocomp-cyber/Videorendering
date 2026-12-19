#!/usr/bin/env python3
"""cek.py <proyek>  -- validasi storyboard, lalu buat cek.jpg (1 frame per adegan + thumbnail)."""
import os, shutil, sys, math
from umum import baca, jalan, browser, durasi
P = os.path.abspath(sys.argv[1])
from validasi_proyek import validasi
errors, saran = validasi(f"{P}/src/proyek.json")
if errors: sys.exit('\n'.join('ERROR: ' + e for e in errors))
for x in saran: print('SARAN:', x)
d = baca(P); ad = d.get("adegan", []); salah = []
if not isinstance(ad, list) or not ad:
    sys.exit("proyek.json harus memiliki adegan[] yang tidak kosong")
if d.get("format") not in ("9:16", "16:9", "1:1", "4:5"):
    sys.exit("format harus salah satu: 9:16, 16:9, 1:1, 4:5")
if int(d.get("fps", 0)) not in (24, 25, 30, 50, 60):
    salah.append("fps disarankan 24, 25, 30, 50, atau 60")
if abs(float(ad[0].get("mulai", -1))) > 0.001:
    salah.append("adegan pertama harus dimulai pada detik 0")
for i, a in enumerate(ad):
    if a["selesai"] <= a["mulai"]: salah.append(f"adegan {i}: selesai <= mulai")
    if i and abs(a["mulai"] - ad[i-1]["selesai"]) > 0.05: salah.append(f"adegan {i}: celah/tumpang tindih di {a['mulai']}s")
    if a.get("file") and not os.path.exists(f"{P}/public/{a['file']}"): salah.append(f"adegan {i}: file tidak ada: {a['file']}")
for k in ("narasi",):
    if d.get(k) and not os.path.exists(f"{P}/public/{d[k]}"): salah.append(f"{k} tidak ada: {d[k]}")
if d.get("narasi") and not salah:
    n = durasi(f"{P}/public/{d['narasi']}")
    if ad[-1]["selesai"] < n - 0.1: salah.append(f"adegan berakhir {ad[-1]['selesai']}s padahal narasi {n:.1f}s (suara terpotong)")
from suara import berkas, potongan
for kunci in ("musik", "suasana"):
    for nama, mulai, _ in potongan(d, kunci):
        if not os.path.exists(f"{P}/public/{berkas(kunci, nama)}"): salah.append(f"{kunci} tidak dikenal di {mulai}s: {nama}")
for i, a in enumerate(ad):
    if a.get("sfx") and not os.path.exists(f"{P}/public/sfx-{a['sfx']}.mp3"): salah.append(f"adegan {i}: sfx tidak dikenal: {a['sfx']}")
    if a.get("jenis") in ("papan", "jejak", "tersangka", "tebak", "deduksi") and not a.get("butir"): salah.append(f"adegan {i}: {a['jenis']} butuh butir[]")
    if a.get("jenis") == "sorot" and not a.get("rahasia"): salah.append(f"adegan {i}: sorot butuh rahasia")
    if a.get("jenis") == "deduksi" and not a.get("kesimpulan"): salah.append(f"adegan {i}: deduksi butuh kesimpulan")
    if a.get("jenis") == "tebak" and a["selesai"] - a["mulai"] < 5: salah.append(f"adegan {i}: tebak butuh minimal 5 detik")
if salah: sys.exit("\n".join(salah))
# saran mutu (tidak menghentikan proses)
for i, a in enumerate(ad):
    dur = a["selesai"] - a["mulai"]
    if d["format"] == "9:16" and dur > 7: print(f"SARAN: adegan {i} {dur:.0f}s terlalu lama tanpa pergantian, pecah jadi dua")
    if len(str(a.get("teks", "")).split()) > 9: print(f"SARAN: adegan {i} teks layar > 9 kata, ringkas")
for i, a in enumerate(ad):
    isi = [a.get(k, "") for k in ("teks", "sub", "salah", "benar", "rahasia", "kesimpulan")] + list(a.get("butir", []))
    perlu = len(" ".join(map(str, isi)).split()) / 3 + 1
    if a["selesai"] - a["mulai"] < perlu - 0.1: print(f"SARAN: adegan {i} butuh sekitar {perlu:.1f}s untuk terbaca, sekarang {a['selesai']-a['mulai']:.1f}s")
    if i and a["jenis"] == ad[i-1]["jenis"] and a["jenis"] != "langkah": print(f"SARAN: adegan {i} jenisnya sama dengan sebelumnya ({a['jenis']}), variasikan")
if not any(a.get("karakter") for a in ad): print("SARAN: belum ada karakter di adegan mana pun")
if not d.get("thumbnail"): print("SARAN: thumbnail kosong, video tidak punya sampul")

# ---- lint mutu (SARAN tidak menghentikan proses; PERBAIKI = wajib ditangani sebelum render) ----
PENJELAS = {"papan", "jejak", "banding", "tebak", "tersangka", "deduksi", "sorot", "custom", "gambar", "angka"}
kata = lambda x: len(str(x or "").split())
n_ad = len(ad); total = ad[-1]["selesai"] - ad[0]["mulai"]
a0 = ad[0]
if kata(a0.get("teks")) > 7: print(f"PERBAIKI: hook adegan 0 terlalu panjang ({kata(a0.get('teks'))} kata); 2-7 kata agar terbaca dalam 3 detik")
if a0["selesai"] - a0["mulai"] > 5: print("SARAN: adegan hook > 5 detik; potong, penonton memutuskan bertahan dalam 3 detik")
if ad[-1]["jenis"] not in ("penutup", "berkas", "deduksi", "kasus") or not (ad[-1].get("teks") or ad[-1].get("sub")):
    print("SARAN: adegan terakhir sebaiknya penutup dengan satu ajakan spesifik (simpan, cek, kirim ke siapa)")
jenis = {a["jenis"] for a in ad}
if n_ad >= 5 and len(jenis) < min(4, n_ad // 2): print(f"SARAN: hanya {len(jenis)} jenis adegan dari {n_ad}; variasikan agar ritme tidak monoton")
pj = sum(a["selesai"] - a["mulai"] for a in ad if a["jenis"] in PENJELAS or a.get("benda") or a.get("ilustrasi"))
if total and pj / total < 0.5: print(f"PERBAIKI: hanya {pj/total:.0%} durasi berisi visual penjelas (minimal 50%); tambah benda/ilustrasi/custom yang menunjukkan gagasannya")
if d.get("sinema", True) is not False:
    bk = sum(1 for a in ad if a.get("kaligrafi"))
    if bk < n_ad * 0.5: print(f"SARAN: kaligrafi baru di {bk}/{n_ad} adegan; isi sebagian besar (1-4 kata bernada cerita)")
    for i, a in enumerate(ad):
        if a["selesai"] - a["mulai"] < 2.5 and i < n_ad - 1: print(f"SARAN: adegan {i} {a['selesai']-a['mulai']:.1f}s; gaya sinema butuh >= 2.5 dtk agar rembesan dan freeze tidak terburu-buru")
if d["format"] == "9:16" and n_ad and total / n_ad > 6: print(f"SARAN: rata-rata {total/n_ad:.1f} dtk per adegan untuk 9:16; targetkan 3-5 dtk")
if not d.get("narasi"):
    tanpa = [i for i, a in enumerate(ad) if not a.get("vo")]
    if tanpa: print(f"SARAN: adegan {tanpa} belum punya vo; naskah suara akan berlubang")
th = d.get("thumbnail") or {}
if th:
    if not 2 <= kata(th.get("judul")) <= 7: print(f"SARAN: judul thumbnail {kata(th.get('judul'))} kata; idealnya 3-6")
    if th.get("sorot") and th["sorot"].lower() not in th.get("judul", "").lower(): print("PERBAIKI: kata sorot thumbnail tidak ada di judul thumbnail")
for i, a in enumerate(ad):
    if a.get("karakter") in ("murid", "murida"): print(f"SARAN: adegan {i} memakai karakter siswa; pakai detektif/asisten (standar brand)")
if os.path.exists(f"{P}/PRODUKSI.md"):
    pr = open(f"{P}/PRODUKSI.md", encoding="utf-8").read()
    if "BELUM" in pr: print("INGAT: PRODUKSI.md masih berisi BELUM; isi sambil bekerja, video tidak boleh diserahkan sebelum lolos")
tmp = f"{P}/.cek"; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
jalan(["npx", "remotion", "bundle", "src/index.tsx", "--out-dir", ".bundle", "--public-dir", "public"], cwd=P)
for i, a in enumerate(ad):
    fr = int((a["mulai"] + (a["selesai"] - a["mulai"]) * 0.75) * d["fps"])
    jalan(["npx", "remotion", "still", ".bundle", "Video", f"{tmp}/{i:03}.jpg", f"--frame={fr}", "--scale=0.3", *browser()], cwd=P)

# ---- kepadatan layar: pita kosong besar di tengah layar (heuristik dari frame cek) ----
try:
    from PIL import Image
    import numpy as np
    for i, a in enumerate(ad):
        im = np.asarray(Image.open(f"{tmp}/{i:03}.jpg").convert("RGB")).astype(int)
        H, W, _ = im.shape
        sub = im[:, int(W * .08):int(W * .92)]
        gray = sub.mean(axis=2); sat = sub.max(axis=2) - sub.min(axis=2)
        isi = ((gray < 185) | (sat > 60)).mean(axis=1) > 0.025   # baris berisi konten
        lo, hi = int(H * .12), int(H * .88); gap = best = 0
        for r in range(lo, hi):
            gap = 0 if isi[r] else gap + 1; best = max(best, gap)
        if best > H * .34: print(f"PERBAIKI: adegan {i} ({a['jenis']}) punya pita kosong ~{best/H:.0%} tinggi layar; besarkan isi, tambah benda/ilustrasi, atau pakai karakter")
        elif isi[lo:hi].mean() < .18: print(f"SARAN: adegan {i} ({a['jenis']}) terlalu lengang; isi hanya {isi[lo:hi].mean():.0%} tinggi area aman")
except Exception as e:
    print("SARAN: cek kepadatan dilewati:", e)
n = len(ad); kol = min(5, n)
jalan(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i", f"{tmp}/%03d.jpg", "-vf", f"tile={kol}x{math.ceil(n/kol)}:padding=6", "-frames:v", "1", f"{P}/cek.jpg"])
jalan(["npx", "remotion", "still", ".bundle", "Thumb-" + ("16x9" if d["format"] == "16:9" else "9x16"), f"{P}/cek-thumb.jpg", "--scale=0.4", *browser()], cwd=P)
print(f"OK. Lihat {P}/cek.jpg dan {P}/cek-thumb.jpg")
