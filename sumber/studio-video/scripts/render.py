#!/usr/bin/env python3
"""render.py <proyek> [--batas DETIK] [--bagian 1-3] [--per 10] [--konkurensi N] [--gpu auto|ya|tidak] [--bundel-saja]
Render per potongan (hasilnya disimpan, jadi revisi kecil tidak merender semuanya lagi).
Bawaan: tanpa batas waktu (dijalankan di repo videorendering / komputer sendiri), satu kali jalan sampai SELESAI.
--batas DETIK    hanya untuk lingkungan yang membatasi waktu perintah: berhenti dengan JEDA, jalankan lagi.
--konkurensi N   jumlah tab browser paralel (bawaan Remotion: setengah jumlah core). Tidak mengubah hasil.
--gpu            auto (bawaan): GPU di Windows/macOS, CPU di Linux/repo. Gagal = otomatis kembali ke CPU.
--bundel-saja    bangun bundel + thumbnail lalu berhenti (untuk pratinjau)."""
import argparse, glob, json, math, os, shutil, subprocess, time
from umum import baca, jalan, browser, durasi, punya_audio, baris_concat
import suara as jalur
import sutradara
import kunci
import pc
ap = argparse.ArgumentParser()
ap.add_argument("proyek"); ap.add_argument("--batas", type=int, default=0); ap.add_argument("--bagian")
ap.add_argument("--per", type=int); ap.add_argument("--thumb", action="store_true")
ap.add_argument("--konkurensi", type=int); ap.add_argument("--bundel-saja", action="store_true")
ap.add_argument("--gpu", choices=("auto", "ya", "tidak"), default="auto")
a = ap.parse_args(); P = os.path.abspath(a.proyek); d = baca(P); mulai = time.time()
# potongan 10 detik: lebih sedikit peluncuran browser. Hanya bila waktu dibatasi, potongan lebih pendek (5 detik) agar muat.
a.per = a.per or (5 if a.batas and d.get("sinema", True) is not False else 10)
TO = 290 if a.batas else None  # batas waktu per perintah; tidak ada bila tidak dibatasi
pc.jendela()
GPU = pc.pakai_gpu(a.gpu)
if pc.WINDOWS and not a.konkurensi: a.konkurensi = pc.tab(os.cpu_count() or 4, pc.ram_bebas_gb())
KON = [f"--concurrency={a.konkurensi}"] if a.konkurensi else []
gl = "angle" if GPU else "swangle"
print(f"gambar: {'GPU (angle)' if GPU else 'CPU'} | tab paralel: {a.konkurensi or 'bawaan Remotion'}", flush=True)

def remotion(cmd):
    """Jalankan perintah Remotion; bila gagal dengan GPU, ulangi dengan CPU dan tetap di CPU."""
    global gl
    lengkap = lambda g: [f"--gl={g}" if x.startswith("--gl=") else x for x in [*cmd, *browser()]]
    if gl == "angle":
        try: return jalan(lengkap("angle"), cwd=P, timeout=TO)
        except SystemExit as e:
            print("GPU gagal dipakai menggambar, dicoba dengan CPU:", str(e)[-300:], flush=True); gl = "swangle"
    return jalan(lengkap("swangle"), cwd=P, timeout=TO)
out = f"{P}/out"; seg = f"{P}/out/segmen"; os.makedirs(seg, exist_ok=True)

fps = d["fps"]; total = math.ceil(max(x["selesai"] for x in d["adegan"]) * fps); n = a.per * fps
jml = math.ceil(total / n)

tanda_bundel = kunci.bundel(P, d, total, a.per)
kunci_potongan = kunci.potongan(P, d, total, a.per)
lama = open(f"{P}/.bundle/tanda.txt").read() if os.path.exists(f"{P}/.bundle/tanda.txt") else ""
if lama != tanda_bundel:
    shutil.rmtree(f"{P}/.bundle", ignore_errors=True)
    jalan(["npx", "remotion", "bundle", "src/index.tsx", "--out-dir", ".bundle", "--public-dir", "public"], cwd=P)
    open(f"{P}/.bundle/tanda.txt", "w").write(tanda_bundel)
    if lama: print("proyek berubah: bundel dibangun ulang")
dibuang = 0
for i in range(1, jml + 1):
    f = f"{seg}/{i:03}.mp4"; kt = f"{seg}/{i:03}.tanda"
    if os.path.exists(f) and (not os.path.exists(kt) or open(kt).read() != kunci_potongan(i)):
        os.remove(f); dibuang += 1
for f in glob.glob(f"{seg}/[0-9][0-9][0-9].mp4"):  # potongan lebih dari jumlah sekarang (video jadi lebih pendek)
    if int(os.path.basename(f)[:3]) > jml: os.remove(f)
if dibuang: print(f"{dibuang} potongan berubah dirender ulang, sisanya dipakai kembali")
sampul = f"{out}/sampul.png" if d.get("thumbnail") and d.get("sampul", 0.6) else None
sin = d.get("sinema", True) is not False
if d.get("thumbnail"):
    hasil_thumb = [f"{out}/thumbnail-{i}.jpg" for i in ("9x16", "16x9", "1x1")] + ([sampul] if sampul else [])
    catatan = f"{out}/thumbnail.tanda"
    if all(map(os.path.exists, hasil_thumb)) and os.path.exists(catatan) and open(catatan).read() == tanda_bundel:
        print("thumbnail tidak berubah, dipakai ulang")
    else:
        if sampul:
            remotion(["npx", "remotion", "still", ".bundle", "Cover", sampul])
        for id_ in ("9x16", "16x9", "1x1"):
            remotion(["npx", "remotion", "still", ".bundle", f"Thumb-{id_}", f"{out}/thumbnail-{id_}.jpg", "--jpeg-quality=95"])
        open(catatan, "w").write(tanda_bundel)
        print("thumbnail selesai", flush=True)
if a.bundel_saja: print("BUNDEL SIAP"); raise SystemExit
awal, akhir = (map(int, a.bagian.split("-")) if a.bagian else (1, jml))
lama_potong = 0
antre = [i for i in range(awal, min(akhir, jml) + 1) if not os.path.exists(f"{seg}/{i:03}.mp4")]
if antre: print(f"{len(antre)} dari {jml} potongan akan dirender (potongan pertama paling lama)", flush=True)
jadi, total_waktu = 0, 0
for i in antre:
    f = f"{seg}/{i:03}.mp4"
    if a.batas and time.time() - mulai + lama_potong * 1.15 > a.batas:
        print(f"JEDA: jalankan lagi perintah yang sama (mulai bagian {i}/{jml})"); raise SystemExit
    t = time.time(); r = f"{(i-1)*n}-{min(i*n, total)-1}"
    print(f"bagian {i}/{jml} mulai...", flush=True)
    remotion(["npx", "remotion", "render", ".bundle", "Video", f"{seg}/tmp.mp4", f"--frames={r}", "--muted", "--codec=h264", "--crf=14", "--x264-preset=veryfast", "--jpeg-quality=95", "--color-space=bt709", *KON])
    os.replace(f"{seg}/tmp.mp4", f); open(f"{seg}/{i:03}.tanda", "w").write(kunci_potongan(i)); lama_potong = time.time() - t
    jadi += 1; total_waktu += lama_potong
    sisa = total_waktu / jadi * (len(antre) - jadi)
    print(f"bagian {i}/{jml} ok ({lama_potong:.0f}s), perkiraan sisa {sisa / 60:.0f} menit", flush=True)
ada = sorted(glob.glob(f"{seg}/[0-9][0-9][0-9].mp4"))
if len(ada) < jml: print(f"{len(ada)}/{jml} potongan tersedia; gabung dilakukan setelah lengkap"); raise SystemExit

# gabung potongan, pasang suara, sambung opening
open(f"{seg}/daftar.txt", "w").write("".join(map(baris_concat, ada)))
isi = f"{out}/isi.mp4"; T = total / fps
cmd = ["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{seg}/daftar.txt"]
suara, label, k = [], [], 1
if d.get("narasi"):
    cmd += ["-i", f"{P}/public/{d['narasi']}"]; suara.append(f"[{k}:a]aresample=48000,highpass=f=75,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=160,loudnorm=I=-15:TP=-1.5,aresample=48000[n]"); label.append("[n]"); k += 1
latar = jalur.buat(P, d, T)
if latar:
    cmd += ["-i", latar]
    jernih = ",equalizer=f=2500:t=o:w=1.6:g=-4" if d.get("narasi") else ""  # beri ruang bagi suara narator
    suara.append(f"[{k}:a]afade=t=out:st={max(T-2,0)}:d=2{jernih}[m]"); label.append("[m]"); k += 1
if d.get("narasi") and latar:  # musik otomatis merunduk saat narator bicara
    suara.append("[n]asplit[n][kunci];[m][kunci]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=650[md]")
    label[label.index("[m]")] = "[md]"
papan = d.get("sinema", True) is not False and d.get("gaya") != "pena"
bunyi = [(x["sfx"], x["mulai"] + float(x.get("sfxTunda", 0)), 1.0) for x in d["adegan"] if x.get("sfx")]
if papan and d.get("efek"):  # gesekan kertas tiap pindah halaman, hentakan saat cap turun
    for i, x in enumerate(d["adegan"]):
        if i and not x.get("sfx"):  # bunyi mengikuti jenis transisi
            bunyi.append({"fokus": ("kaca", x["mulai"], 0.45), "selam": ("kaca", x["mulai"], 0.6), "cahaya": ("terungkap", x["mulai"], 0.45)}.get(sutradara.transisi(d["adegan"], i), ("kertas", x["mulai"], 0.6)))
        if x.get("cap") or x.get("jenis") == "penutup": bunyi.append(("stempel", x["mulai"] + min((x["selesai"] - x["mulai"]) * 0.45, 1.2) + 8 / fps, 0.8))
    bunyi = [b for b in bunyi if os.path.exists(f"{P}/public/sfx-{b[0]}.mp3")]
for j, (nama, detik, keras) in enumerate(bunyi):
    cmd += ["-i", f"{P}/public/sfx-{nama}.mp3"]
    suara.append(f"[{k}:a]aresample=48000,volume={d.get('volumeSfx', .5) * keras:.3f},adelay={int(detik * 1000)}:all=1[s{j}]"); label.append(f"[s{j}]"); k += 1
if d.get("efek") and not (papan and os.path.exists(f"{P}/public/sfx-kertas.mp3")):
    wk = [int(x["mulai"] * 1000) for x in d["adegan"][1:] if not x.get("sfx")]
    if wk:
        cmd += ["-f", "lavfi", "-i", "anoisesrc=d=0.22:c=pink:r=48000:a=0.35"]
        suara.append(f"[{k}:a]highpass=f=900,lowpass=f=5000,afade=t=in:d=0.08,afade=t=out:st=0.08:d=0.14,asplit={len(wk)}" + "".join(f"[w{i}]" for i in range(len(wk))))
        suara += [f"[w{i}]adelay={ms}:all=1[x{i}]" for i, ms in enumerate(wk)]
        label += [f"[x{i}]" for i in range(len(wk))]; k += 1
if label:
    suara.append("".join(label) + f"amix=inputs={len(label)}:duration=longest:normalize=0,apad[a]")
else:
    cmd += ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]; suara.append(f"[{k}:a]anull[a]")
jalan(cmd + ["-filter_complex", ";".join(suara), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ac", "2", "-t", str(T), isi])
hasil = f"{out}/video-final.mp4"; intro = d.get("intro")
W, H = {"9:16": (1080, 1920), "16:9": (1920, 1080), "1:1": (1080, 1080), "4:5": (1080, 1350)}[d["format"]]
batas_mb = float(d.get("batasMB", 100))  # hanya pengaman; CRF 19 biasanya jauh di bawahnya

dur_total = total / fps + ((intro.get("durasi") or durasi(f"{P}/public/{intro['file']}") - intro.get("mulai", 0)) if intro else 0)
# CRF dengan atap bitrate: kualitas tetap tinggi, tapi video panjang tidak melewati batas ukuran
maks_kbps = max(1500, int(batas_mb * 8000 * 0.92 / dur_total - 192))

def enkode(crf):
    """Satu kali encode: sambung opening + tempel sampul + suara. Potongan sumber berkualitas tinggi,
    jadi video tidak mengalami kompresi bertingkat (dulu 3 kali, tiap kali menambah blok dan noda)."""
    cmd, k, fc = ["ffmpeg", "-v", "error", "-y"], 0, []
    if intro:
        src = f"{P}/public/{intro['file']}"; s0 = intro.get("mulai", 0); dur = intro.get("durasi") or durasi(src) - s0
        cmd += ["-ss", str(s0), "-t", str(dur), "-i", src]; k += 1
        fc.append(f"[0:v]scale={W}:{H}:force_original_aspect_ratio=decrease:flags=lanczos,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color={intro.get('latar','black')},setsar=1,fps={fps},format=yuv420p[v0]")
        fc.append(f"[1:v]setsar=1,fps={fps},format=yuv420p[v1]")
        fc.append(("[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:%s[a0]" % dur) if punya_audio(src) else f"anullsrc=r=48000:cl=stereo,atrim=0:{dur}[a0]")
        fc.append("[v0][a0][v1][1:a]concat=n=2:v=1:a=1[vc][a]")
    cmd += ["-i", isi]; ik = k; k += 1
    if not intro: fc.append(f"[{ik}:v]setsar=1,fps={fps},format=yuv420p[vc]"); fc.append(f"[{ik}:a]anull[a]")
    if sampul:  # thumbnail menjadi frame pertama video tanpa menambah durasi (suara tetap sinkron)
        sc = float(d.get("sampul", 0.6))
        cmd += ["-loop", "1", "-framerate", str(fps), "-t", str(sc), "-i", sampul]
        fc.append(f"[{k}:v]format=rgba,fade=t=out:st={max(sc-.2,0)}:d=0.2:alpha=1[c]")
        fc.append("[vc][c]overlay=eof_action=pass,format=yuv420p[v]")
    else:
        fc.append("[vc]null[v]")
    def susun(nama):
        return cmd + ["-filter_complex", ";".join(fc), "-map", "[v]", "-map", "[a]", *pc.argumen_enkoder(nama, crf, maks_kbps),
                      "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                      "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", hasil]
    if ENKODER != "libx264":
        if subprocess.run(susun(ENKODER), capture_output=True, timeout=TO).returncode == 0: return
        print("encoder GPU gagal, dipakai CPU", flush=True)
    jalan(susun("libx264"), timeout=TO)

ENKODER = pc.pilih_enkoder(GPU)
print(f"encode akhir: {ENKODER}", flush=True)
crf_akhir = int(d.get("crf", 19))
enkode(crf_akhir)
for _ in range(2):  # jaga-jaga bila masih melewati batas, naikkan CRF (jarang terjadi)
    if os.path.getsize(hasil) / 1e6 <= batas_mb: break
    crf_akhir += 3; print(f"{os.path.getsize(hasil)/1e6:.0f} MB > {batas_mb:.0f} MB: encode ulang CRF {crf_akhir}", flush=True); enkode(crf_akhir)
# volume akhir disamakan ke standar platform (dua lintasan, gambar tidak di-encode ulang)
if d.get("narasi") or latar or d.get("efek") or any(x.get("sfx") for x in d["adegan"]):
    sasaran = "loudnorm=I=-14:TP=-1.5:LRA=11"
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", hasil, "-vn", "-af", sasaran + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
    if float(m["input_i"]) > -60:
        af = (f"{sasaran}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
              f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
              # pembatas puncak pada 192 kHz: hentakan sfx tidak lagi pecah, juga sesudah kompresi AAC
              ",aresample=192000,alimiter=limit=0.75:attack=2:release=60:level=false,aresample=48000")
        jalan(["ffmpeg", "-v", "error", "-y", "-i", hasil, "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", f"{out}/keras.mp4"])
        os.replace(f"{out}/keras.mp4", hasil)
print(f"SELESAI: {hasil} | {durasi(hasil):.1f}s | {os.path.getsize(hasil)/1e6:.1f} MB")
if os.path.exists(f"{P}/PAKET-PC"):
    from kumpul import kumpul; kumpul(P, hasil, d)
