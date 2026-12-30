#!/usr/bin/env python3
"""cek.py <proyek> [--statis] [--pakai-bundel]
Validasi storyboard, lalu (kecuali --statis) buat cek.jpg (1 frame per adegan) dan cek-thumb.jpg.
--statis        hanya validasi dan saran, tanpa browser/npm (dipakai Claude sebelum membuat paket).
--pakai-bundel  pakai .bundle yang baru dibuat render.py (dipakai di repo videorendering)."""
import os, shutil, sys, math, re
from umum import baca, jalan, browser, durasi, cari_aset
args = [x for x in sys.argv[1:] if not x.startswith("--")]
STATIS, PAKAI = "--statis" in sys.argv, "--pakai-bundel" in sys.argv
P = os.path.abspath(args[0]); d = baca(P); ad = d["adegan"]; salah = []
LATAR = ("kantor", "bukti", "digital", "nyata", "malam")
TRANSISI = ("selam", "biasa", "sapu", "balik", "dorong", "tarik", "geser", "fokus", "cahaya")
PANEL = ("arsip", "koran", "rahasia", "plakat")
if d.get("latar") not in (None, *LATAR): sys.exit(f"latar proyek tak dikenal, pilih: {', '.join(LATAR)}")
for i, a in enumerate(ad):
    if a["selesai"] <= a["mulai"]: salah.append(f"adegan {i}: selesai <= mulai")
    if i and abs(a["mulai"] - ad[i-1]["selesai"]) > 0.05: salah.append(f"adegan {i}: celah/tumpang tindih di {a['mulai']}s")
    if a.get("file") and not cari_aset(P, a["file"]): salah.append(f"adegan {i}: file tidak ada: {a['file']}")
for k in ("narasi",):
    if d.get(k) and not os.path.exists(f"{P}/public/{d[k]}"): salah.append(f"{k} tidak ada: {d[k]}")
if d.get("narasi") and not salah:
    n = durasi(f"{P}/public/{d['narasi']}")
    if ad[-1]["selesai"] < n - 0.1: salah.append(f"adegan berakhir {ad[-1]['selesai']}s padahal narasi {n:.1f}s (suara terpotong)")
if d.get("intro") and not cari_aset(P, d["intro"]["file"]): salah.append(f"intro tidak ada: {d['intro']['file']}")
from suara import berkas, potongan
for kunci in ("musik", "suasana"):
    for nama, mulai, _ in potongan(d, kunci):
        if nama != "ruang" and not cari_aset(P, berkas(kunci, nama)): salah.append(f"{kunci} tidak dikenal di {mulai}s: {nama}")
for i, a in enumerate(ad):
    if a.get("sfx") and not cari_aset(P, f"sfx-{a['sfx']}.mp3"): salah.append(f"adegan {i}: sfx tidak dikenal: {a['sfx']}")
    if a.get("jenis") in ("papan", "jejak", "tersangka", "tebak", "deduksi") and not a.get("butir"): salah.append(f"adegan {i}: {a['jenis']} butuh butir[]")
    if a.get("jenis") in ("ponsel", "laptop"):
        L = a.get("layar") or []
        if not 1 <= len(L) <= 3: salah.append(f"adegan {i}: ponsel butuh layar[] berisi 1-3")
        for l in L:
            if not l.get("judul") or not 1 <= len(l.get("menu", [])) <= 4 or not 1 <= l.get("ketuk", 1) <= len(l.get("menu", [])):
                salah.append(f"adegan {i}: tiap layar ponsel butuh judul, menu (1-4), ketuk (nomor baris)")
    if a.get("jenis") == "jaringan" and not (2 <= len(a.get("butir", [])) <= 4 and 1 <= a.get("penyusup", len(a.get("butir", []))) <= len(a.get("butir", []))): salah.append(f"adegan {i}: jaringan butuh butir[] 2-4 dan penyusup (nomor urut)")
    if a.get("jenis") == "sinyal" and not (a.get("salah") and a.get("benar")): salah.append(f"adegan {i}: sinyal butuh salah dan benar")
    if a.get("jenis") == "sandi" and not (a.get("lemah") and a.get("kuat")): salah.append(f"adegan {i}: sandi butuh lemah dan kuat")
    if a.get("jenis") == "tombol" and not 1 <= len(a.get("tombol") or []) <= 3:
        salah.append(f"adegan {i}: tombol butuh tombol[] berisi 1-3")
    if a.get("jenis") == "pindai":
        if not a.get("pesan") or not 1 <= len(a.get("tanda", [])) <= 4: salah.append(f"adegan {i}: pindai butuh pesan dan tanda[] 1-4")
        for x in a.get("tanda", []):
            if x not in a.get("pesan", ""): salah.append(f"adegan {i}: tanda '{x}' tidak ada persis di pesan")
    if a.get("jenis") == "sorot" and not a.get("rahasia"): salah.append(f"adegan {i}: sorot butuh rahasia")
    if a.get("jenis") == "deduksi" and not a.get("kesimpulan"): salah.append(f"adegan {i}: deduksi butuh kesimpulan")
    if a.get("jenis") == "tebak" and a["selesai"] - a["mulai"] < 5: salah.append(f"adegan {i}: tebak butuh minimal 5 detik")
for i, a in enumerate(ad):
    j, n = a.get("jenis"), len(a.get("butir", []))
    if j == "pembuka" and not a.get("teks"): salah.append(f"adegan {i}: pembuka butuh teks")
    if j == "timbangan" and not (a.get("kiri") and a.get("kanan")): salah.append(f"adegan {i}: timbangan butuh kiri dan kanan")
    if j == "grafik" and not (2 <= len(a.get("data", [])) <= 4 and all(isinstance(x.get("nilai"), (int, float)) and x["nilai"] > 0 and x.get("label") for x in a["data"])): salah.append(f"adegan {i}: grafik butuh data[] 2-4 berisi label dan nilai > 0")
    if j in ("lini", "tangga") and not 2 <= n <= 4: salah.append(f"adegan {i}: {j} butuh butir[] 2-4")
for i, a in enumerate(ad):
    if a.get("kamera") and a["kamera"] not in ("dorong", "tarik", "geser", "turun", "orbit", "fokus", "diam"): salah.append(f"adegan {i}: kamera tidak dikenal: {a['kamera']}")
    if a.get("jenis") == "jam":
        w = []
        for k in ("saksi", "bukti"):
            x = a.get(k) if isinstance(a.get(k), dict) else {}
            m = re.fullmatch(r"(\d{1,2})[:.](\d{2})", str(x.get("jam", "")))
            if not (m and int(m[1]) < 24 and int(m[2]) < 60 and x.get("label")): salah.append(f"adegan {i}: jam butuh {k}{{jam: \"21:00\", label}}")
            else: w.append(int(m[1]) * 60 + int(m[2]))
        if len(w) == 2 and w[0] == w[1]: salah.append(f"adegan {i}: jam saksi dan bukti sama, tidak ada kontradiksi")
    if a.get("jenis") == "peta":
        T = a.get("titik") or []
        if not (2 <= len(T) <= 4 and all(isinstance(x, dict) and x.get("label") and all(0 <= x.get(k, 0.5) <= 1 for k in "xy") for x in T)): salah.append(f"adegan {i}: peta butuh titik[] 2-4 berisi label (x, y opsional 0-1)")
    if a.get("jenis") == "dokumen":
        B, J = a.get("baris") or [], a.get("janggal") or []
        if not (a.get("kop") and 3 <= len(B) <= 6 and all(isinstance(x, str) for x in B)): salah.append(f"adegan {i}: dokumen butuh kop dan baris[] 3-6")
        nomor = [x.get("baris") for x in J if isinstance(x, dict) and x.get("catatan")]
        if not (1 <= len(J) <= 3 and len(nomor) == len(J) and all(isinstance(n, int) and 1 <= n <= len(B) for n in nomor) and len(set(nomor)) == len(nomor)):
            salah.append(f"adegan {i}: dokumen butuh janggal[] 1-3 {{baris: nomor 1..{len(B)} tanpa kembar, catatan}}")
        elif a["selesai"] - a["mulai"] < 3 + 2 * len(J): salah.append(f"adegan {i}: dokumen dengan {len(J)} temuan butuh minimal {3 + 2 * len(J)} detik")
    if a.get("transisi") and a["transisi"] not in TRANSISI: salah.append(f"adegan {i}: transisi tak dikenal, pilih: {', '.join(TRANSISI)}")
    if a.get("latar") not in (None, False, *LATAR): salah.append(f"adegan {i}: latar tak dikenal, pilih: {', '.join(LATAR)}")
    if a.get("animasi") not in (None, "ketik", "tirai"): salah.append(f"adegan {i}: animasi hanya ketik atau tirai")
    if a.get("bentuk") not in (None, "donat"): salah.append(f"adegan {i}: bentuk grafik hanya donat")
    if a.get("bentuk") == "donat" and not 2 <= len(a.get("data") or []) <= 5: salah.append(f"adegan {i}: donat butuh data 2-5")
    if a.get("panel") and a["panel"] not in PANEL: salah.append(f"adegan {i}: panel tak dikenal, pilih: {', '.join(PANEL)}")
    F = a.get("fokus")
    if F is not None and not (isinstance(F, list) and len(F) == 2 and all(isinstance(x, (int, float)) and 0 <= x <= 1 for x in F)): salah.append(f"adegan {i}: fokus harus [x, y] bernilai 0-1")
from promo import periksa as periksa_promo, teks_adegan
salah_promo, saran_promo = periksa_promo(d)
salah += salah_promo
if salah: sys.exit("\n".join(salah))
for s in saran_promo: print("SARAN: " + s)
# saran mutu (tidak menghentikan proses)
for i, a in enumerate(ad):
    dur = a["selesai"] - a["mulai"]
    if d["format"] == "9:16" and dur > (10 if a.get("jenis") == "dokumen" else 7): print(f"SARAN: adegan {i} {dur:.0f}s terlalu lama tanpa pergantian, pecah jadi dua")
    if len(str(a.get("teks", "")).split()) > 9: print(f"SARAN: adegan {i} teks layar > 9 kata, ringkas")
for i, a in enumerate(ad):
    if len(str(a.get("kaligrafi", "")).split()) > 4: print(f"SARAN: adegan {i} kaligrafi > 4 kata, persingkat agar terbaca")
for i, a in enumerate(ad):
    isi = [a.get(k, "") for k in ("teks", "sub", "salah", "benar", "rahasia", "kesimpulan")] + list(a.get("butir", []))
    isi += [a.get("pesan", "")] + [l.get("judul", "") for l in a.get("layar", [])] + [m for l in a.get("layar", []) for m in l.get("menu", [])]
    B = a.get("baris", [])  # yang harus terbaca: kop, baris temuan, catatan
    isi += [a.get("kop", "")] + [v for x in a.get("janggal", []) if isinstance(x, dict) and 0 < x.get("baris", 0) <= len(B) for v in (B[x["baris"] - 1], x.get("catatan", ""))]
    isi += teks_adegan(a) + [x.get("label", "") for x in (a.get("saksi"), a.get("bukti"), *a.get("titik", [])) if isinstance(x, dict)]
    perlu = len(" ".join(map(str, isi)).split()) / 3 + 1
    if a["selesai"] - a["mulai"] < perlu - 0.1: print(f"SARAN: adegan {i} butuh sekitar {perlu:.1f}s untuk terbaca, sekarang {a['selesai']-a['mulai']:.1f}s")
    if i and a.get("jenis") and a.get("jenis") == ad[i-1].get("jenis") and a["jenis"] != "langkah": print(f"SARAN: adegan {i} jenisnya sama dengan sebelumnya ({a['jenis']}), variasikan")
# teks terlalu panjang untuk kotaknya (huruf; perkiraan dari cek.jpg, ambang boleh disetel)
def panjang(i, nama, isi, batas):
    if len(str(isi)) > batas: print(f"SARAN: adegan {i} {nama} {len(str(isi))} huruf, maks. {batas} agar muat di kotaknya")
for i, a in enumerate(ad):
    for k in ("salah", "benar"): panjang(i, k, a.get(k, ""), 28)
    batas = 14 if a.get("jenis") == "jaringan" else 16 if a.get("jenis") == "tangga" else 36
    for x in a.get("butir", []): panjang(i, "butir", x, batas)
    if a.get("jenis") == "dokumen":
        panjang(i, "kop", a.get("kop", ""), 24)
        for x in a.get("baris", []): panjang(i, "baris", x, 30)
        for x in a.get("janggal", []): panjang(i, "catatan", x.get("catatan", ""), 28)
    for x in a.get("titik", []): panjang(i, "titik", x.get("label", ""), 18)
    for k in ("saksi", "bukti"):
        if isinstance(a.get(k), dict): panjang(i, k, a[k].get("label", ""), 18)
    for l in a.get("layar", []):
        panjang(i, "judul layar", l.get("judul", ""), 22)
        for m in l.get("menu", []): panjang(i, "menu", m, 22)
POSE_OK = {"diam","jelaskan","tawar","tunjuk","ide","pikir","kaget","senang","jempol","jalan","lari","jongkok","lentera","periksa","kaca","baca","tablet","laptop","foto","teropong","topi","silang","belakang",
           "duduk","renung","langkah","cemas","ponsel","netral","serius","teriak","kedip","panik"}  # lihat references/tokoh-foto.md
TOKOH_OK = {"sherlocompa","wajaha","wajah-perempuan","sherlocomp","sherlocomp-pensil","wajah","foto","pensil","sherlocomp-wajah","detektif","detektifa","asisten","duo","perempuan","laki","detektif-laki","detektif-perempuan"}
for i, a in enumerate(ad):
    if a.get("karakter") and a["karakter"] not in TOKOH_OK: print(f"SARAN: adegan {i} karakter '{a['karakter']}' tidak dikenal, dianggap detektif")
    for p in ([a["pose"]] if isinstance(a.get("pose"), str) else a.get("pose") or []):
        if p not in POSE_OK: print(f"SARAN: adegan {i} pose '{p}' tidak dikenal, dipakai 'diam'")
    if a.get("tampil") == "penuh" and a.get("karakter") in ("wajah","wajaha","wajah-perempuan"): print(f"SARAN: adegan {i} karakter 'wajah' hanya wajah; tampil penuh diabaikan")
_src = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "template", "src")
if not os.path.isdir(_src): _src = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src")
_nama = set()
for _f in ("ilustrasi.tsx", "perangkat.tsx"):
    with open(os.path.join(_src, _f), encoding="utf-8") as _h: _nama |= set(re.findall(r"^\s*'?([a-z][a-z0-9-]*)'?: (?:'|HPB|LPB)", _h.read(), re.M))
for i, a in enumerate(ad):
    if a.get("ilustrasi") and a["ilustrasi"] not in _nama: print(f"SARAN: adegan {i} ilustrasi '{a['ilustrasi']}' tidak dikenal, tampil sebagai tanda tanya")
if not any(a.get("karakter") for a in ad): print("SARAN: belum ada karakter di adegan mana pun")
if not d.get("thumbnail"): print("SARAN: thumbnail kosong, video tidak punya sampul")
# saran retensi
total = ad[-1]["selesai"]
if ad[0].get("jenis") != "pembuka": print("SARAN: retensi: adegan pertama sebaiknya jenis 'pembuka' (hook sinematik)")
elif len(ad[0]["teks"].split()) > 7: print("SARAN: retensi: hook > 7 kata, persingkat")
if ad[0]["selesai"] > 3.5: print("SARAN: retensi: hook > 3,5 detik, segera masuk isi")
if total >= 20 and not any(a.get("petunjuk") for a in ad): print("SARAN: retensi: beri 'petunjuk': 1..N pada adegan inti agar penonton menunggu sisanya")
nomor = [a["petunjuk"] for a in ad if a.get("petunjuk")]
if nomor != list(range(1, len(nomor) + 1)): print(f"SARAN: retensi: nomor petunjuk harus urut 1..N, sekarang {nomor}")
GERAK = {"pembuka","timbangan","grafik","lini","tangga","papan","berkas","sorot","jejak","tersangka","tebak","deduksi","ponsel","laptop","tombol","jaringan","sandi","pindai","sinyal","custom","gambar","angka","jam","peta","dokumen","produk","gejala","kriteria","cocok","jujur","ajakan"}
porsi = sum(a["selesai"] - a["mulai"] for a in ad if a.get("jenis") in GERAK) / total
if porsi < 0.6: print(f"SARAN: retensi: visual penjelas bergerak baru {porsi:.0%} dari durasi, target minimal 60%")
# variasi visual
for i in range(2, len(ad)):
    for k in ("transisi", "panel"):
        if ad[i].get(k) and ad[i].get(k) == ad[i-1].get(k) == ad[i-2].get(k): print(f"SARAN: adegan {i} {k} '{ad[i][k]}' tiga kali berturut-turut, variasikan")
# kacamata penonton
for i, a in enumerate(ad):
    for x in a.get("poin", []): panjang(i, "poin", x.get("teks", ""), 30); panjang(i, "sebab", x.get("sebab", ""), 46)
    for x in list(a.get("cocok", [])) + list(a.get("tidak", [])): panjang(i, "cocok/tidak", x, 34)
    if a.get("jenis") == "ajakan": panjang(i, "tombol", a.get("tombol", ""), 26)
    if a.get("jenis") == "produk":
        for x in a.get("butir", []): panjang(i, "butir", x, 32)
if d.get("narasi") and not (d.get("caption") or {}).get("aktif"):
    print("SARAN: penonton: ada narasi tapi caption mati; banyak yang menonton tanpa suara, set caption.aktif true")
if len(ad) >= 6 and sum(1 for a in ad if a.get("karakter")) / len(ad) > 0.6:
    print("SARAN: penonton: tokoh ada di lebih dari 60% adegan; sisakan untuk hook, reaksi, penutup agar isi tampil besar")
if total >= 15 and ad[-1].get("jenis") not in ("penutup", "ajakan"): print("SARAN: penonton: akhiri dengan adegan 'penutup' berisi satu ajakan")
batas_huruf = {"9:16": 140, "4:5": 130, "16:9": 130, "1:1": 110}.get(d["format"], 130)
for i, a in enumerate(ad):
    n = sum(len(str(a.get(k, ""))) for k in ("teks", "sub", "salah", "benar", "kesimpulan", "rahasia")) + sum(len(str(x)) for x in a.get("butir", []))
    if n > batas_huruf: print(f"SARAN: adegan {i} {n} huruf, terlalu padat untuk {d['format']} (maks. {batas_huruf}); ringkas atau pecah")
from nilai import nilai
for k, v in nilai(d).items():
    if v < 0.8: print(f"NILAI {v * 10:.1f}/10 {k}")
if STATIS: print("OK (statis). Pratinjau visual (cek.jpg) dibuat otomatis di repo videorendering."); sys.exit()
tmp = f"{P}/.cek"; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
if PAKAI:
    if not os.path.exists(f"{P}/.bundle/index.html"): sys.exit("belum ada .bundle: jalankan render.py dulu")
else:
    jalan(["npx", "remotion", "bundle", "src/index.tsx", "--out-dir", ".bundle", "--public-dir", "public"], cwd=P)
for i, a in enumerate(ad):
    fr = int((a["mulai"] + (a["selesai"] - a["mulai"]) * 0.75) * d["fps"])
    jalan(["npx", "remotion", "still", ".bundle", "Video", f"{tmp}/{i:03}.jpg", f"--frame={fr}", "--scale=0.3", '--props={"cek":true}', *browser()], cwd=P)
n = len(ad); kol = min(5, n)
jalan(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i", f"{tmp}/%03d.jpg", "-vf", f"tile={kol}x{math.ceil(n/kol)}:padding=6", "-frames:v", "1", f"{P}/cek.jpg"])
jalan(["npx", "remotion", "still", ".bundle", "Thumb-" + ("16x9" if d["format"] == "16:9" else "9x16"), f"{P}/cek-thumb.jpg", "--scale=0.4", *browser()], cwd=P)
print(f"OK. Lihat {P}/cek.jpg dan {P}/cek-thumb.jpg")
