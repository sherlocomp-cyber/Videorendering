#!/usr/bin/env python3
"""Sintesis ulang 4 musik sinematik (komposisi asli, tanpa sampel). Butuh numpy + ffmpeg.
python scripts/buat_musik.py   -> brand/audio/musik-{misteri,investigasi,tegang,klimaks}.mp3
Instrumen: cimbalom (dawai dipukul, berpasangan), pizzicato, seksi string, biola, bass, tom.
Semua loop mulus: nada dan gema yang melewati akhir dilipat ke awal."""
import os, subprocess, sys, tempfile, wave, numpy as np
R = 44100
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "brand", "audio")
rng = np.random.default_rng(221)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(d * R)) / R

def pukul(m, d=2.2, keras=1.0):  # cimbalom
    t = tt(d); y = np.zeros_like(t); f0 = hz(m)
    for det in (-.0022, .0022):
        for h in range(1, 15):
            f = f0 * (1 + det) * h * np.sqrt(1 + .00025 * h * h)
            if f > 15000: break
            y += np.sin(2*np.pi*f*t) * np.exp(-(1.6 + .75*h) * t) / h**.85
    palu = rng.uniform(-1, 1, len(t)) * np.exp(-700 * t)
    return (y + .5 * palu) * np.minimum(1, t / .0015) * np.minimum(1, (d - t) / .08) * keras

def petik(m, d=.6):  # pizzicato
    t = tt(d); f = hz(m)
    y = sum(np.sin(2*np.pi*f*h*t) * np.exp(-(7 + 4*h) * t) / h for h in range(1, 9))
    return y * np.minimum(1, t / .003)

def gesek(m, d, serang=.35, lepas=.6, pemain=5, terang=14):
    t = tt(d); y = np.zeros_like(t)
    for _ in range(pemain):
        f = hz(m) * (1 + rng.uniform(-.004, .004)); v = rng.uniform(4.8, 6)
        ph = 2*np.pi*f*t + (f*.004/v) * np.sin(2*np.pi*v*t + rng.uniform(0, 6))
        for h in range(1, terang):
            if f*h > 9000: break
            y += np.sin(h*ph + rng.uniform(0, 6)) / h**1.25
    e = np.minimum(1, t/serang) * np.minimum(1, (d - t)/lepas)
    return y / pemain * np.sin(e * np.pi / 2) ** 2

def bas(m, d):
    t = tt(d); f = hz(m)
    y = np.sin(2*np.pi*f*t) + .45*np.sin(4*np.pi*f*t) + .2*np.sin(6*np.pi*f*t)
    return y * np.minimum(1, t/.02) * np.exp(-1.1*t) * np.minimum(1, (d - t)/.1)

def tom(f=58, d=1.6):
    t = tt(d); ph = 2*np.pi * (f*t + f*.9 * (1 - np.exp(-28*t)) / 28)
    n = np.convolve(rng.uniform(-1, 1, len(t)), np.ones(30)/30, "same")
    return (np.sin(ph) * np.exp(-3.2*t) + 1.4 * n * np.exp(-14*t)) * np.minimum(1, t/.002)

def detak(d=.08):
    t = tt(d); n = rng.uniform(-1, 1, len(t))
    return (n - np.convolve(n, np.ones(3)/3, "same")) * np.exp(-130*t)

class Lagu:
    def __init__(self, bpm, bar):
        self.b = 60 / bpm; self.n = int(round(bar * 4 * self.b * R)); self.buf = np.zeros((2, self.n))
    def main(self, x, ketuk, g, pan=0):
        idx = (np.arange(len(x)) + int(round(ketuk * self.b * R))) % self.n
        a = (pan + 1) * np.pi / 4
        for c, k in enumerate((np.cos(a), np.sin(a))): np.add.at(self.buf[c], idx, x * g * k)
    def simpan(self, nama, gema=.28, rt=2.3):
        t = tt(rt); out = np.zeros_like(self.buf)
        for c in range(2):
            ir = rng.normal(0, 1, len(t)) * np.exp(-6.9 * t / rt); ir = np.convolve(ir, np.ones(9)/9, "same")
            ir[:int(.018*R)] = 0; ir /= np.sqrt((ir**2).sum())
            p = np.zeros(self.n); np.add.at(p, np.arange(len(ir)) % self.n, ir)
            out[c] = self.buf[c] + gema * np.fft.irfft(np.fft.rfft(self.buf[c]) * np.fft.rfft(p), self.n)
        out = out / np.abs(out).max() * .7
        with tempfile.TemporaryDirectory() as tmp:
            p = f"{tmp}/a.wav"
            with wave.open(p, "wb") as w:
                w.setnchannels(2); w.setsampwidth(2); w.setframerate(R)
                w.writeframes((out.T * 32767).astype("<i2").tobytes())
            # samakan kekerasan ke -19 LUFS dengan gain tetap, agar loop tidak berubah bentuk
            log = subprocess.run(["ffmpeg", "-hide_banner", "-i", p, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
            i = float(log.split("Summary:")[-1].split("I:")[1].split("LUFS")[0])
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p, "-af", f"volume={-19 - i:.2f}dB,alimiter=limit=0.8:level=false",
                            "-b:a", "128k", f"{OUT}/musik-{nama}.mp3"], check=True)
        print(f"musik-{nama}.mp3  {self.n / R:.1f}s")

os.makedirs(OUT, exist_ok=True)
Dm, Gm, A7, Bb, F, C = [50, 53, 57], [43, 46, 50], [45, 49, 52], [46, 50, 53], [41, 45, 48], [48, 52, 55]

# 1. misteri: pembuka. String gelap, cimbalom jarang dan bergema.
L = Lagu(66, 8)
tema = [(74,0,2),(77,2,1),(76,3,1)], [(73,0,3),(69,3,1)], [(70,0,2),(74,2,2)], [(73,0,2),(69,2,2)]
for i, c in enumerate([Dm, Dm, Gm, A7] * 2):
    s = i*4
    for j, m in enumerate(c): L.main(gesek(m, 4*L.b + .7, 1.1, 1.0, terang=8), s, .075, (-.5, 0, .5)[j])
    L.main(bas(c[0] - 12, 4*L.b), s, .2)
    for m, at, d in tema[i % 4]: L.main(pukul(m, 2.6), s + at, .12 if i < 4 else .15, .25)
    if i % 4 == 0: L.main(tom(46, 2.4), s, .3)
L.simpan("misteri", .42, 3.0)

# 2. investigasi: isi cerita. Ostinato cimbalom, pizzicato, biola masuk di putaran kedua.
L = Lagu(100, 8)
mel = [(69,0,1.5),(74,1.5,2.5)], [(70,0,1.5),(74,1.5,2.5)], [(73,0,1.5),(76,1.5,2.5)], [(77,0,2),(74,2,2)]
for i, c in enumerate([Dm, Gm, A7, Dm] * 2):
    s = i*4
    for k, st in enumerate((0,1,2,1,0,2,1,2)):
        L.main(pukul(c[st] + 24, 1.0, 1 if k % 2 == 0 else .6), s + k/2, .065, -.35)
    for k in (0, 2): L.main(bas(c[0] - 12, 1.6*L.b), s + k, .23)
    for k in (1, 3): L.main(petik(c[2] + 12), s + k, .17, .4)
    for k in range(4): L.main(detak(), s + k + .5, .055, .15)
    for j, m in enumerate(c): L.main(gesek(m, 4*L.b + .3, .5, .5, 3, 7), s, .035, (-.6, 0, .6)[j])
    if i >= 4:
        for m, at, d in mel[i % 4]: L.main(gesek(m, d*L.b + .2, .12, .25, 2), s + at, .085, .1)
L.simpan("investigasi", .22, 1.8)

# 3. tegang: sebelum jawaban. Detak, nada rendah menekan, gesekan sekon kecil.
L = Lagu(80, 8)
for i in range(8):
    s = i*4; naik = .6 + .4 * (i % 4) / 3
    L.main(gesek(38, 4*L.b + .5, .9, .9, 6, 10), s, .1 * naik)
    L.main(gesek(62 + (i % 4 == 3), 4*L.b + .5, 1.4, .9, 4, 9), s, .045 * naik, -.4)
    L.main(gesek(63, 4*L.b + .5, 2.0, .9, 4, 9), s, .032 * naik, .4)
    for k in range(8): L.main(detak(), s + k/2, .09 if k % 2 == 0 else .045, -.1 if k % 4 < 2 else .1)
    L.main(tom(52), s, .27); L.main(tom(52), s + .5, .16)
    if i % 2: L.main(pukul(86, 2.5), s + 2.5, .06, .5)
L.simpan("tegang", .33, 2.6)

# 4. klimaks: terungkap dan penutup. String penuh, tom, melodi cimbalom + biola.
L = Lagu(92, 8)
mel = [(74,0,1),(77,1,1),(81,2,2)], [(82,0,2),(77,2,2)], [(79,0,1),(76,1,1),(72,2,2)], [(73,0,2),(76,2,1),(81,3,1)]
for i, c in enumerate([Dm, Bb, C, A7] * 2):
    s = i*4
    for j, m in enumerate(c):
        L.main(gesek(m + 12, 4*L.b + .5, .25, .6), s, .062, (-.6, 0, .6)[j])
        L.main(gesek(m, 4*L.b + .5, .25, .6, 4), s, .045, (.4, 0, -.4)[j])
    for k in range(8): L.main(gesek(c[0], .42*L.b, .03, .1, 4, 12), s + k/2, .075 if k % 2 == 0 else .045)
    L.main(bas(c[0] - 12, 4*L.b), s, .26)
    L.main(tom(55), s, .34, -.2); L.main(tom(68), s + 2.5, .2, .25); L.main(tom(62), s + 3.5, .16, .25)
    for m, at, d in mel[i % 4]:
        L.main(pukul(m, 1.8), s + at, .12, -.15)
        if i >= 4: L.main(gesek(m, d*L.b + .25, .1, .3, 3), s + at, .085, .2)
L.simpan("klimaks", .28, 2.2)

import subprocess, sys, os; subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "rapikan_aset.py")])  # samakan volume
