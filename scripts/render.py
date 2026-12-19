#!/usr/bin/env python3
"""render.py <proyek> [--batas 250] [--bagian 1-3] [--per 4] [--thumb] [--crf N] [--maks-mb 30] [--konkuren N]
Render per potongan (bisa dilanjutkan). Jalankan ulang sampai muncul SELESAI.

v2.2 - perubahan utama:
  * satu browser untuk semua thumbnail dan potongan (bantu.mjs), bukan satu browser per potongan;
  * latar kertas sinema dirender SEKALI jadi JPEG per adegan ("panggang"), bukan dihitung ulang tiap frame dan gambar-pena (PNG transparan, fase pena);
  * sfx dan desis transisi mengikuti kemunculan visual (jadwal.ts), bukan a.mulai mentah;
  * gambar hanya di-encode SEKALI (potongan Remotion disambung tanpa encode ulang; dulu tiga generasi pada CRF 27);
  * suara dimixdown ke WAV lalu di-encode AAC SEKALI di akhir (dulu tiga generasi AAC);
  * CRF otomatis: kualitas setinggi mungkin yang masih muat di --maks-mb (0 = tanpa batas)."""
import argparse, glob, hashlib, json, math, os, shutil, subprocess, time
from umum import baca, jalan, browser, durasi, punya_audio, ukur_keras, cpu_konkuren, lead_dtk as jalur_lead, lamaBeku_dtk
import suara as jalur

ap = argparse.ArgumentParser()
ap.add_argument("proyek"); ap.add_argument("--batas", type=int, default=250); ap.add_argument("--bagian")
ap.add_argument("--per", type=int); ap.add_argument("--thumb", action="store_true")
ap.add_argument("--crf", type=int); ap.add_argument("--maks-mb", type=float, default=30); ap.add_argument("--konkuren", type=int)
a = ap.parse_args(); P = os.path.abspath(a.proyek); d = baca(P); mulai = time.time()
sin = d.get("sinema", True) is not False
a.per = a.per or 4
out = f"{P}/out"; seg = f"{out}/segmen"; bake = f"{out}/bake"; os.makedirs(seg, exist_ok=True)
fps = d["fps"]; W, H = {"9:16": (1080, 1920), "16:9": (1920, 1080), "1:1": (1080, 1080), "4:5": (1080, 1350)}[d["format"]]
total = math.ceil(max(x["selesai"] for x in d["adegan"]) * fps); T = total / fps
n = a.per * fps; jml = math.ceil(total / n)
exe = [x.split("=", 1)[1] for x in browser()]; exe = exe[0] if exe else None

if d.get("narasi") and os.path.exists(f"{P}/public/{d['narasi']}"):
    dn = durasi(f"{P}/public/{d['narasi']}")
    if dn > T + 0.15: print(f"PERINGATAN: narasi {dn:.1f}s lebih panjang dari video {T:.1f}s; ujung suara akan terpotong. Perpanjang adegan terakhir.")

# ---- tanda proyek: berubah => potongan, bundle, dan aset panggang lama dibuang ----
h = hashlib.sha1(b"render-2.2")
for akar in (f"{P}/src", f"{P}/public"):
    for dp, dn_, fn in os.walk(akar):
        dn_.sort()
        for nama in sorted(fn):
            f = os.path.join(dp, nama); h.update(os.path.relpath(f, P).encode()); h.update(open(f, "rb").read())
h.update(str(a.per).encode()); h.update(str(a.crf).encode()); tanda = h.hexdigest()
lama = open(f"{seg}/tanda.txt").read() if os.path.exists(f"{seg}/tanda.txt") else ""
if lama != tanda:
    if lama: print("proyek berubah: potongan lama dibuang")
    shutil.rmtree(seg, ignore_errors=True); os.makedirs(seg); shutil.rmtree(bake, ignore_errors=True)
    shutil.rmtree(f"{P}/.bundle", ignore_errors=True)
    for f in glob.glob(f"{out}/intro*-*.mp4"): os.remove(f)
    open(f"{seg}/tanda.txt", "w").write(tanda)
ulang = a.thumb or lama != tanda
if not os.path.exists(f"{P}/.bundle/index.html"):
    jalan(["npx", "remotion", "bundle", "src/index.tsx", "--out-dir", ".bundle", "--public-dir", "public"], cwd=P)


def bantu(mode, rencana, batas):
    rn = f"{out}/rencana-{mode}.json"; json.dump(rencana, open(rn, "w"))
    r = subprocess.run(["node", "scripts/bantu.mjs", mode, f"{P}/.bundle", rn], cwd=P, capture_output=True, text=True, timeout=max(60, batas + 45))
    if r.returncode: raise SystemExit("GAGAL render (node):\n" + (r.stderr or r.stdout)[-2500:])
    return r.stdout


# ---- still: sampul, thumbnail, dan aset panggang (satu browser) ----
intro = d.get("intro"); intro_awal = bool(intro) and intro.get("posisi", "awal") == "awal"
sampul_dtk = float(d.get("sampul", 0.6)) if d.get("thumbnail") else 0
sampul = f"{out}/sampul.png"
stills = []
if d.get("thumbnail"):
    if sampul_dtk and (ulang or not os.path.exists(sampul)): stills.append({"id": "Cover", "keluar": sampul, "format": "png"})
    for id_ in ("9x16", "16x9", "1x1"):
        if ulang or not os.path.exists(f"{out}/thumbnail-{id_}.jpg"):
            stills.append({"id": f"Thumb-{id_}", "keluar": f"{out}/thumbnail-{id_}.jpg", "format": "jpeg", "kualitas": 92})
penas = [i for i, x in enumerate(d["adegan"]) if x.get("beku", 1) != 0 and lamaBeku_dtk(d, i) > 0] if sin else []
if sin:  # latar kertas: satu JPEG per adegan, dirender sekali (satu browser) lalu dipakai ulang tiap frame
    for i in range(len(d["adegan"])):
        if not os.path.exists(f"{bake}/kertas-{i}.jpg"): stills.append({"id": f"Kertas-{i}", "keluar": f"{bake}/kertas-{i}.jpg", "format": "jpeg", "kualitas": 95})
if sin:  # isi beku dan gambar-pena (PNG transparan) untuk fase pena
    for i in penas:
        for nama in ("beku", "pena"):
            if not os.path.exists(f"{bake}/{nama}-{i}.png"): stills.append({"id": f"{nama.capitalize()}-{i}", "keluar": f"{bake}/{nama}-{i}.png", "format": "png"})
if stills:
    bantu("still", {"exe": exe, "stills": stills, "batas": a.batas - (time.time() - mulai)}, a.batas)
    kurang = [x for x in stills if not os.path.exists(x["keluar"])]
    print(f"still siap ({len(stills) - len(kurang)}/{len(stills)})", flush=True)
    if kurang: print("JEDA: jalankan lagi perintah yang sama (masih menyiapkan gambar panggang)"); raise SystemExit
os.makedirs(f"{P}/.bundle/public/bake", exist_ok=True)  # folder public di dalam .bundle disajikan apa adanya
for f in glob.glob(f"{bake}/*.jpg") + glob.glob(f"{bake}/*.png"): shutil.copy(f, f"{P}/.bundle/public/bake/" + os.path.basename(f))
props = {"bake": {"kertas": sin, "pena": penas}}

# ---- potongan video ----
awal_b, akhir_b = (map(int, a.bagian.split("-")) if a.bagian else (1, jml))
kunci_crf = f"{seg}/crf.txt"
crf = int(open(kunci_crf).read()) if os.path.exists(kunci_crf) else (a.crf or (21 if sin else 20))
konkuren = a.konkuren or cpu_konkuren()
perkiraan = max(30, n * (0.9 if sin else 0.45))  # detik per potongan sebelum ada ukuran nyata


def jalankan(daftar, crf_):
    sisa = a.batas - (time.time() - mulai)
    pl = [{"no": i, "awal": (i - 1) * n, "akhir": min(i * n, total) - 1, "keluar": f"{seg}/{i:03}.mp4"} for i in daftar]
    o = bantu("potong", {"exe": exe, "crf": crf_, "preset": "veryfast", "jpeg": 90, "konkuren": konkuren, "props": props,
                         "batas": sisa, "potongan": pl, "estimasi": perkiraan}, int(sisa))
    for baris in o.splitlines():
        if baris.startswith("OK "):
            no, dt = baris.split()[1:3]; print(f"bagian {no}/{jml} ok ({float(dt):.0f}s, CRF {crf_})", flush=True)
    return o


def ada(i): return os.path.exists(f"{seg}/{i:03}.mp4")


def jeda():
    print(f"JEDA: jalankan lagi perintah yang sama (mulai bagian {min(i for i in range(1, jml + 1) if not ada(i))}/{jml})"); raise SystemExit


perlu = [i for i in range(awal_b, min(akhir_b, jml) + 1) if not ada(i)]
# potongan pertama dulu: ukurannya dipakai untuk memilih CRF yang muat di batas ukuran, lalu CRF dikunci
if perlu and not os.path.exists(kunci_crf) and not a.crf and a.maks_mb:
    for _ in range(3):
        if not ada(1): jalankan([1], crf)
        if not ada(1): jeda()
        dur1 = min(n, total) / fps; byte = os.path.getsize(f"{seg}/001.mp4")
        prediksi = byte / dur1 * T + (T * 192_000 / 8) + 2_500_000  # video + audio AAC 192k + opening
        if prediksi / 1e6 <= a.maks_mb * 0.97 or crf >= 34: break
        baru = min(34, crf + max(1, math.ceil(math.log(prediksi / 1e6 / a.maks_mb) / math.log(1.12))) + 1)
        print(f"perkiraan {prediksi/1e6:.0f} MB > {a.maks_mb:.0f} MB: CRF {crf} -> {baru}", flush=True)
        os.remove(f"{seg}/001.mp4"); crf = baru
    open(kunci_crf, "w").write(str(crf))
elif not os.path.exists(kunci_crf):
    open(kunci_crf, "w").write(str(crf))
perlu = [i for i in range(awal_b, min(akhir_b, jml) + 1) if not ada(i)]
if perlu:
    jalankan(perlu, crf)
    if any(not ada(i) for i in perlu): jeda()
ada_semua = sorted(glob.glob(f"{seg}/[0-9]*.mp4"))
if len(ada_semua) < jml: print(f"{len(ada_semua)}/{jml} potongan tersedia; gabung dilakukan setelah lengkap"); raise SystemExit


# ---- opening: dikodekan sekali (di-cache) dengan parameter sama dengan potongan agar bisa disambung tanpa encode ulang ----
def profil(f):
    r = jalan(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
               "stream=profile,level,pix_fmt,width,height,r_frame_rate", "-of", "json", f])
    return json.loads(r)["streams"][0]


vlist = list(ada_semua); dur_intro = 0.0; salin_penuh = True
if intro:
    src = f"{P}/public/{intro['file']}"; s0 = float(intro.get("mulai", 0))
    dur_i = float(intro.get("durasi") or durasi(src) - s0); dur_intro = round(dur_i * fps) / fps   # kelipatan frame: A/V tetap sinkron
    intro_file = f"{out}/intro2-{crf}-{'c' if intro_awal and sampul_dtk else 'n'}.mp4"
    if not os.path.exists(intro_file):
        fc = (f"[0:v]scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color={intro.get('latar','black')},"
              f"setsar=1,fps={fps},format=yuv420p[v0]")
        cmd = ["ffmpeg", "-v", "error", "-y", "-ss", str(s0), "-t", f"{dur_intro:.6f}", "-i", src]
        if intro_awal and sampul_dtk:  # sampul menjadi frame pertama video (yang dipilih platform sebagai cover)
            cmd += ["-loop", "1", "-framerate", str(fps), "-t", str(sampul_dtk), "-i", sampul]
            fc += f";[1:v]format=rgba,fade=t=out:st={max(sampul_dtk-.2,0)}:d=0.2:alpha=1[c];[v0][c]overlay=eof_action=pass,format=yuv420p[v]"
        else: fc += ";[v0]null[v]"
        jalan(cmd + ["-filter_complex", fc, "-map", "[v]", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", str(crf), "-pix_fmt", "yuv420p",
                     "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-video_track_timescale", "90000", "-frames:v", str(round(dur_intro * fps)), intro_file], timeout=200)
    pa, pb = profil(intro_file), profil(ada_semua[0])
    salin_penuh = all(pa.get(k) == pb.get(k) for k in ("profile", "level", "pix_fmt", "width", "height", "r_frame_rate"))
    vlist = [intro_file] + vlist if intro_awal else vlist + [intro_file]

# ---- suara: satu mixdown WAV (tanpa generasi AAC antara), lalu satu kali encode di akhir ----
Ttot = T + dur_intro
cmd = ["ffmpeg", "-v", "error", "-y"]; suara, label, k = [], [], 0
if d.get("narasi"):
    nr = f"{P}/public/{d['narasi']}"; ukur = ukur_keras(nr, "loudnorm=I=-16:TP=-2:LRA=11")
    rantai = "aresample=48000,highpass=f=70,acompressor=threshold=0.1:ratio=2.2:attack=6:release=160:makeup=1.4"  # suara lebih padat dan jelas
    cmd += ["-i", nr]; suara.append(f"[{k}:a]{rantai}" + (f",{ukur}" if ukur else "") + ",aresample=48000,aformat=channel_layouts=stereo[n]"); label.append("[n]"); k += 1
latar = jalur.buat(P, d, T)
if latar:
    cmd += ["-i", latar]; suara.append(f"[{k}:a]afade=t=out:st={max(T-2,0)}:d=2[m]"); label.append("[m]"); k += 1
if d.get("narasi") and latar:  # musik otomatis merunduk saat narator bicara
    suara.append("[n]asplit[n][kunci];[m][kunci]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md]")
    label[label.index("[m]")] = "[md]"
for j, (ix, x) in enumerate((i_, a_) for i_, a_ in enumerate(d["adegan"]) if a_.get("sfx")):
    cmd += ["-i", f"{P}/public/sfx-{x['sfx']}.mp3"]
    ms = max(0, int((x["mulai"] - jalur_lead(d, ix) + float(x.get("sfxTunda", 0))) * 1000))
    suara.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,volume={d.get('volumeSfx', .5)},adelay={ms}:all=1[s{j}]"); label.append(f"[s{j}]"); k += 1
if d.get("efek"):
    wk = [max(0, int((x["mulai"] - jalur_lead(d, i_)) * 1000)) for i_, x in enumerate(d["adegan"]) if i_ and not x.get("sfx")]
    if wk:
        cmd += ["-f", "lavfi", "-i", "anoisesrc=d=0.22:c=pink:r=48000:a=0.35"]
        suara.append(f"[{k}:a]highpass=f=900,lowpass=f=5000,afade=t=in:d=0.08,afade=t=out:st=0.08:d=0.14,aformat=channel_layouts=stereo,asplit={len(wk)}" + "".join(f"[w{i}]" for i in range(len(wk))))
        suara += [f"[w{i}]adelay={ms}:all=1[x{i}]" for i, ms in enumerate(wk)]
        label += [f"[x{i}]" for i in range(len(wk))]; k += 1
isi_wav = f"{out}/isi.wav"
if label:
    suara.append("".join(label) + f"amix=inputs={len(label)}:duration=longest:normalize=0,apad,atrim=0:{T:.6f}[a]")
else:
    cmd += ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]; suara.append(f"[{k}:a]atrim=0:{T:.6f}[a]")
jalan(cmd + ["-filter_complex", ";".join(suara), "-map", "[a]", "-ar", "48000", "-ac", "2", "-c:a", "pcm_f32le", isi_wav])
audio_wav = isi_wav
if intro:  # audio opening disambung ke mixdown (akurat sampel) sebelum normalisasi akhir
    src = f"{P}/public/{intro['file']}"; s0 = float(intro.get("mulai", 0)); gabung = f"{out}/audio-penuh.wav"
    ia = (f"[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{dur_intro:.6f}[i]" if punya_audio(src)
          else f"anullsrc=r=48000:cl=stereo,atrim=0:{dur_intro:.6f}[i]")
    urut = "[i][b]" if intro_awal else "[b][i]"
    jalan(["ffmpeg", "-v", "error", "-y", "-ss", str(s0), "-t", f"{dur_intro:.6f}", "-i", src, "-i", isi_wav, "-filter_complex",
           f"{ia};[1:a]aresample=48000,aformat=channel_layouts=stereo[b];{urut}concat=n=2:v=0:a=1[a]", "-map", "[a]", "-c:a", "pcm_f32le", gabung])
    audio_wav = gabung
af = ukur_keras(audio_wav, "loudnorm=I=-14:TP=-1.5:LRA=11")
af = (af + ",aresample=48000") if af else "anull"

# ---- rakit: video disalin (tanpa encode ulang), suara di-encode AAC sekali ----
hasil = f"{out}/video-final.mp4"
open(f"{seg}/daftar.txt", "w").write("".join(f"file '{f}'\n" for f in vlist))
base = ["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{seg}/daftar.txt", "-i", audio_wav, "-af", af, "-map", "0:v", "-map", "1:a"]
if salin_penuh: video = ["-c:v", "copy"]
else:  # parameter opening berbeda dari potongan: satu-satunya encode ulang gambar (sekali, kualitas tinggi)
    print("catatan: opening tidak cocok untuk disalin; gambar di-encode sekali")
    video = ["-c:v", "libx264", "-preset", "veryfast", "-crf", str(max(16, crf - 3)), "-pix_fmt", "yuv420p"]
jalan(base + video + ["-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-t", f"{Ttot:.6f}", "-movflags", "+faststart", hasil], timeout=290)
mb = os.path.getsize(hasil) / 1e6
if a.maks_mb and mb > a.maks_mb: print(f"PERINGATAN: {mb:.1f} MB melebihi {a.maks_mb:.0f} MB; jalankan ulang dengan --crf {crf + 3}")
json.dump({"versi": "2.2", "crf": crf, "potongan": jml, "per_dtk": a.per, "durasi": round(Ttot, 3), "mb": round(mb, 2), "konkuren": konkuren,
           "intro_disalin": salin_penuh}, open(f"{out}/render-laporan.json", "w"))
print(f"SELESAI: {hasil} | {durasi(hasil):.1f}s | {mb:.1f} MB | CRF {crf}")
