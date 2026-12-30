"""Suasana ruang detektif, dibuat saat render (tanpa sampel pihak lain, tanpa pustaka tambahan):
gerimis di kaca (desis lembut + tetes) dan detak jam dinding, stereo 30 detik yang bisa diulang tanpa sambungan."""
import array, math, os, random, wave

R, D = 48000, 30
N = R * D

def desis(r):
    """derau yang disaring: tanpa dengung rendah dan tanpa tajam di telinga; awal dan akhir menyambung"""
    x = [r.uniform(-1, 1) for _ in range(N)]
    a = b = 0.0
    for i in range(-4000, N):
        a += 0.22 * (x[i] - a); b += 0.03 * (a - b)
        if i >= 0: x[i] = a - b
    return x

def buat(keluar):
    kanal = []
    for k in range(2):
        r = random.Random(41 + k)
        x = desis(r)
        for i in range(N):  # hembusan pelan
            x[i] *= 0.16 * (1 + 0.22 * math.sin(2 * math.pi * 3 * i / N + k) + 0.12 * math.sin(2 * math.pi * 7 * i / N))
        for _ in range(D * 9):  # tetes di kaca
            mulai, f, keras = r.randrange(N), r.uniform(1400, 4200), r.random() ** 3 * 0.22 + 0.015
            for j in range(int(R * 0.018)):
                x[(mulai + j) % N] += keras * math.exp(-j / (R * 0.003)) * math.sin(2 * math.pi * f * j / R)
        for s in range(D):  # jam: tik-tok bergantian, sedikit di kiri
            f, keras = (1900, 0.11) if s % 2 == 0 else (1450, 0.085)
            keras *= 1 if k == 0 else 0.6
            for j in range(int(R * 0.03)):
                x[s * R + j] += keras * math.exp(-j / (R * 0.004)) * (math.sin(2 * math.pi * f * j / R) + 0.5 * math.sin(2 * math.pi * f * 0.31 * j / R))
        kanal.append(x)
    data = array.array("h", bytes(N * 4))
    for k in range(2):
        data[k::2] = array.array("h", (int(max(-1, min(1, v)) * 32767) for v in kanal[k]))
    os.makedirs(os.path.dirname(keluar) or ".", exist_ok=True)
    with wave.open(keluar, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes(data.tobytes())
    return keluar

if __name__ == "__main__":
    import sys
    buat(sys.argv[1] if len(sys.argv) > 1 else "amb-ruang.wav")
