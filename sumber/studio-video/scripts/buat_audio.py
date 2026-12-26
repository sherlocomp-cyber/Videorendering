#!/usr/bin/env python3
"""Sintesis ulang semua efek suara dan musik latar (asli, tanpa sampel pihak lain). Butuh numpy + ffmpeg.
python scripts/buat_audio.py   -> brand/audio/*.mp3"""
import os, subprocess, wave, tempfile, numpy as np
R = 44100; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "brand", "audio")
rng = np.random.default_rng(7)
def t(d): return np.arange(int(d * R)) / R
def sin(f, d): return np.sin(2 * np.pi * f * t(d))
def sapu(f0, f1, d): return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, int(d * R))) / R)
def decay(x, k): return x * np.exp(-k * np.arange(len(x)) / R) * np.minimum(1, np.arange(len(x)) / (R * .004))
def bising(d): return rng.uniform(-1, 1, int(d * R))
def halus(x, n): return np.convolve(x, np.ones(n) / n, "same")
def taruh(buf, x, at, g=1.0):
    i = int(at * R) % len(buf); idx = (np.arange(len(x)) + i) % len(buf); np.add.at(buf, idx, x * g)
def simpan(nama, x, puncak=.7):
    x = x / max(1e-9, np.abs(x).max()) * puncak
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f: p = f.name
    with wave.open(p, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype("<i2").tobytes())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p, "-b:a", "96k", f"{OUT}/{nama}.mp3"], check=True); os.remove(p)

os.makedirs(OUT, exist_ok=True)
def sisip(buf, x, at): i = int(at * R); buf[i:i+len(x)] += x[:len(buf)-i]
def kosong(d): return np.zeros(int(d * R))
def gesek(m, d):  # nada biola: harmonik gergaji + vibrato
    x = t(d); f = nada(m); ph = 2*np.pi*f*x + (f*.006/5.5)*2*np.pi*np.sin(2*np.pi*5.5*x)
    y = sum(np.sin(h*ph)/h for h in range(1, 9)); e = np.minimum(1, np.minimum(x/.12, (d-x)/.25)); return halus(y, 5) * e
def nada(m): return 440 * 2 ** ((m - 69) / 12)
def klik(k=200, n=2): b = bising(.03); return decay(b - halus(b, n), k)

w = bising(.35); simpan("sfx-kaca", halus(w, 14) * np.sin(np.pi*np.arange(len(w))/len(w))**2 + .25*sapu(1400, 2600, .35)*np.linspace(0, 1, len(w))**3)
k = kosong(1.1)
for i in range(11): sisip(k, klik(140, 6), i*.085 + rng.uniform(0, .02))
simpan("sfx-ketik", k)
def stempel():
    x = decay(sapu(170, 55, .35), 12); y = decay(halus(bising(.08), 4), 60); x[:len(y)] += y; return x
simpan("sfx-stempel", stempel())
k = kosong(1.5)
for i in range(4): sisip(k, decay(halus(bising(.12), 22), 35) + decay(sin(90, .12), 40)*.3, i*.36); sisip(k, klik(90, 3)*.15, i*.36 + .07)
simpan("sfx-langkah", k)
k = kosong(2.0)
for i in range(4): sisip(k, klik(220, 2 if i % 2 == 0 else 5), i*.5)
simpan("sfx-jam", k, .5)
k = kosong(.8)
for i in range(3): sisip(k, decay(sapu(190, 110, .14) + halus(bising(.14), 8), 32), i*.19)
simpan("sfx-ketuk", k)
p = bising(.5); e = halus(np.abs(bising(.5)), 900); simpan("sfx-kertas", (p - halus(p, 4)) * np.sin(np.pi*np.arange(len(p))/len(p)) * (e/e.max())**3, .5)
simpan("sfx-petunjuk", decay(sin(1318, 1.2) + .5*sin(1976, 1.2) + .25*sin(2637, 1.2), 4))
k = kosong(1.6)
for m, at, d in ((57, 0, .28), (56, .28, .28), (50, .56, 1.0)): sisip(k, gesek(m, d) + gesek(m + 7, d), at)
simpan("sfx-terungkap", k)

def pluk(m, d=.5, k=7): f = nada(m); return decay(sin(f, d) + .4*sin(2*f, d) + .15*sin(3*f, d), k)
def tik(): return klik(160, 3)
def lagu(nama, bpm, akor, melodi, pizz, jam):
    b = 60 / bpm; bar = 4*b; buf = np.zeros(int(round(bar*len(akor)*2*R)))
    for n in range(len(akor)*2):
        c = akor[n % len(akor)]; s = n*bar
        for m in c: taruh(buf, gesek(m, bar), s, .045)
        for i, step in enumerate(pizz):
            if step is not None: taruh(buf, pluk(c[step % len(c)] + 12, .5, 9), s + i*b/2, .3)
        for i in (0, 2): taruh(buf, pluk(c[0] - 12, .9, 4), s + i*b, .4)
        if jam:
            for i in range(8): taruh(buf, tik(), s + i*b/2, .10 if i % 2 == 0 else .05)
        if n >= len(akor):
            for m, at, d in melodi[n % len(akor)]: taruh(buf, gesek(m, d*b), s + at*b, .12)
    simpan(nama, buf, .8)
D = [[50,53,57],[55,58,62],[57,61,64],[50,53,57]]
lagu("musik-baker-street", 84, D, [[(74,0,2),(77,2,2)], [(79,0,3),(77,3,1)], [(76,0,2),(73,2,2)], [(74,0,4)]], [0,None,2,None,1,None,2,None], False)
lagu("musik-penyelidikan", 96, D, [[(69,0,1),(74,2,2)], [(70,0,2),(74,2,2)], [(73,0,1),(76,2,2)], [(74,0,3)]], [0,1,2,1,0,1,2,1], True)
lagu("musik-kabut-london", 66, [[45,48,52],[41,45,48],[38,41,45],[40,44,47]], [[(69,0,4)], [(72,0,4)], [(74,0,3),(72,3,1)], [(71,0,4)]], [0,None,None,None,2,None,None,None], True)
print("audio selesai:", OUT)

# suasana: derau sintesis yang bisa diulang tanpa sambungan kentara (8 detik)
def suasana(nama, x, puncak=.5):
    n = int(.5 * R); r = np.linspace(0, 1, n)
    y = x[:-n].copy(); y[:n] = x[:n] * r + x[-n:] * (1 - r)
    simpan(f"amb-{nama}", y, puncak)
def panjang(): return bising(8.5)
x = halus(panjang(), 60); g = 1 + .5 * np.sin(2*np.pi*np.arange(len(x))/(R*4))
suasana("malam", x * g, .35)
x = panjang(); suasana("hujan", halus(x, 3) - halus(x, 40), .45)
x = halus(panjang(), 90) * 2.5
for at in rng.uniform(0, 8.4, 70):
    k = klik(rng.uniform(150, 320), 2) * rng.uniform(.2, .8); i = int(at*R); x[i:i+len(k)] += k[:len(x)-i]
suasana("perapian", x, .5)

import subprocess, sys, os; subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "rapikan_aset.py")])  # samakan volume
