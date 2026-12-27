#!/usr/bin/env python3
"""transkrip.py <audio> [-o transkrip.srt] [--bahasa id] [--batas 240]
Transkripsi di sandbox (Whisper small lewat sherpa-onnx). Unduhan pertama +-640 MB dari GitHub.
Bisa dilanjutkan: bila berhenti karena batas waktu, jalankan lagi perintah yang sama."""
import argparse, json, os, re, subprocess, sys, tarfile, time, urllib.request

ap = argparse.ArgumentParser()
ap.add_argument("audio"); ap.add_argument("-o", "--keluar", default="transkrip.srt")
ap.add_argument("--bahasa", default="id"); ap.add_argument("--batas", type=int, default=240)
a = ap.parse_args()
mulai = time.time()
try:
    import numpy as np, sherpa_onnx
except ImportError:
    subprocess.run([sys.executable, "-m", "pip", "install", "-q", "sherpa-onnx", "numpy", "--break-system-packages"], check=True)
    import numpy as np, sherpa_onnx

ASR = os.path.expanduser("~/asr"); NAMA = "sherpa-onnx-whisper-small"
M = os.path.join(ASR, NAMA, "small-")
berkas = [M + "encoder.int8.onnx", M + "decoder.int8.onnx", M + "tokens.txt"]
if not all(os.path.exists(f) for f in berkas):
    os.makedirs(ASR, exist_ok=True)
    arsip = os.path.join(ASR, NAMA + ".tar.bz2")
    urllib.request.urlretrieve(f"https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{NAMA}.tar.bz2", arsip)
    perlu = {os.path.relpath(f, ASR) for f in berkas}
    with tarfile.open(arsip) as t:
        for m in t:
            if m.name in perlu: t.extract(m, ASR)
    os.remove(arsip)
    print("model siap; jalankan lagi bila perintah ini berhenti karena batas waktu", flush=True)

pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", a.audio, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(pcm, np.float32); total = len(x) / 16000
log = subprocess.run(["ffmpeg", "-i", a.audio, "-af", "silencedetect=n=-35dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr
jeda = [(float(s) + float(e)) / 2 for s, e in zip(re.findall(r"silence_start: ([\d.]+)", log), re.findall(r"silence_end: ([\d.]+)", log))]

simpan = a.keluar + ".sebagian.json"
kunci = [os.path.abspath(a.audio), os.path.getsize(a.audio), a.bahasa]
data = json.load(open(simpan)) if os.path.exists(simpan) else {}
hasil = data.get("hasil", []) if data.get("kunci") == kunci else []
t = hasil[-1][1] if hasil else 0.0
r = None
while t < total - 0.3:
    if time.time() - mulai > a.batas:
        sys.exit(f"BELUM SELESAI ({t:.0f}/{total:.0f} dtk): jalankan lagi perintah yang sama")
    r = r or sherpa_onnx.OfflineRecognizer.from_whisper(encoder=berkas[0], decoder=berkas[1], tokens=berkas[2], language=a.bahasa, num_threads=1)
    # potong di jeda: cukup pendek agar waktu caption dekat, cukup panjang agar akurat
    c = [m for m in jeda if t + 5 < m <= t + 14]
    e = c[-1] if c else min(total, t + 14)
    if total - e < 2: e = total
    s = r.create_stream(); s.accept_waveform(16000, x[int(t * 16000):int(e * 16000)]); r.decode_stream(s)
    hasil.append([t, e, s.result.text.strip()]); t = e
    json.dump({"kunci": kunci, "hasil": hasil}, open(simpan, "w"), ensure_ascii=False)
    print(f"{hasil[-1][0]:6.1f}-{e:6.1f}  {hasil[-1][2]}", flush=True)

def waktu(d):
    ms = round(d * 1000); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
open(a.keluar, "w", encoding="utf-8").write("".join(f"{i}\n{waktu(s)} --> {waktu(e)}\n{k}\n\n" for i, (s, e, k) in enumerate([h for h in hasil if h[2]], 1)))
os.remove(simpan)
print("selesai:", a.keluar)
