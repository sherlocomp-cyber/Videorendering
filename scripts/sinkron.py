"""sinkron.py - penyelaras kata ke audio tanpa model suara (hanya numpy + ffmpeg).

Masalah v2.1.2: waktu kata dibagi rata menurut jumlah huruf di seluruh bagian bersuara, sehingga
galat menumpuk dan teks muncul tidak pas dengan suara. Di sini ada tiga lapis:
  1. JANGKAR JEDA   : jeda di audio dicocokkan ke tanda baca naskah (DP), jadi galat tidak menumpuk
                      melewati batas kalimat/frasa.
  2. BOBOT SUKU KATA: lama kata diperkirakan dari suku kata, bukan huruf (+ pemanjangan akhir frasa).
  3. PATAHAN ENERGI : batas kata dipasang pada lembah energi suara terdekat (Viterbi), karena
                      di antara kata hampir selalu ada lekukan energi walau tanpa jeda.
Hasil terbaik tetap dari SRT/VTT berwaktu kata; ini pengganti yang jauh lebih tepat daripada perkiraan lama.
"""
import re, subprocess
import numpy as np

HOP = 0.010          # detik per frame energi
KUAT = re.compile(r"[.!?؟…]+[\"')\]»”’]*$")
SEDANG = re.compile(r"[,;:،؛–—]+[\"')\]»”’]*$")


def baca_audio(path, sr=16000):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(sr), "-f", "s16le", "-"],
                       capture_output=True)
    if r.returncode or not r.stdout:
        raise RuntimeError("tidak bisa membaca audio: " + r.stderr.decode(errors="ignore")[-300:])
    return np.frombuffer(r.stdout, dtype=np.int16).astype(np.float32) / 32768.0, sr


def amplop(x, sr):
    """Energi dB per frame 10 ms (jendela 25 ms), setelah tapis lolos-tinggi ringan."""
    x = np.append(x[0], x[1:] - 0.97 * x[:-1])
    n, h, w = len(x), int(sr * HOP), int(sr * 0.025)
    if n < w: return np.full(1, -90.0)
    k = 1 + (n - w) // h
    idx = np.arange(w)[None, :] + h * np.arange(k)[:, None]
    rms = np.sqrt((x[idx] ** 2).mean(axis=1) + 1e-10)
    return 20 * np.log10(rms + 1e-6)


def haluskan(e, n):
    if n <= 1: return e.copy()
    return np.convolve(np.pad(e, (n // 2, n - 1 - n // 2), mode="edge"), np.ones(n) / n, mode="valid")


def ambang(e):
    dasar, puncak = np.percentile(e, 8), np.percentile(e, 96)
    return max(dasar + 0.22 * (puncak - dasar), puncak - 38)


def potongan_suara(e, jeda_min=0.12, suara_min=0.06):
    """Daftar (awal, akhir) dalam frame untuk bagian bersuara, dipisah jeda >= jeda_min detik."""
    es = haluskan(e, 3); hidup = es > ambang(es)
    seg, mulai, n = [], None, len(hidup)
    for i in range(n):
        if hidup[i] and mulai is None: mulai = i
        if (not hidup[i]) and mulai is not None:
            seg.append([mulai, i]); mulai = None
    if mulai is not None: seg.append([mulai, n])
    gabung = []
    for s in seg:  # rapatkan celah pendek (konsonan letup, napas tipis)
        if gabung and (s[0] - gabung[-1][1]) * HOP < jeda_min: gabung[-1][1] = s[1]
        else: gabung.append(s)
    gabung = [s for s in gabung if (s[1] - s[0]) * HOP >= suara_min]
    # pre-roll kecil dan ekor agar awal konsonan lembut tidak terpotong
    return [(max(0, a - 2), min(n, b + 3)) for a, b in gabung]


def suku_kata(kata):
    """Perkiraan jumlah suku kata (Latin: gugus vokal; Arab: huruf dasar; angka: 1,5 per digit)."""
    t = re.sub(r"[^\w]", "", kata, flags=re.U)
    if not t: return 1.0
    arab = re.findall(r"[\u0621-\u064A]", t)
    if len(arab) >= max(2, len(t) // 2):
        return max(1.0, len(arab) * 0.55 + 0.5)
    if t.isdigit(): return max(1.0, len(t) * 1.5)
    v = re.findall(r"ai|au|oi|ei|[aeiouAEIOU\u00C0-\u00FF]", t.lower())
    if not v: return max(1.0, len(t) / 3)
    return float(len(v)) + 0.15 * len(t) / max(len(v), 1) * 0  # hanya vokal; huruf tak ikut


def bobot(kata):
    """Lama relatif ucapan satu kata (suku kata + jeda artikulasi + pemanjangan di akhir frasa)."""
    w = 0.55 + suku_kata(kata) + 0.10 * len(re.sub(r"\W", "", kata)) / 3
    if KUAT.search(kata): w *= 1.15
    elif SEDANG.search(kata): w *= 1.08
    return w


def _depth(es):
    """Kedalaman lembah (dB) tiap frame terhadap puncak lokal 150 ms di sekitarnya."""
    n = len(es); pad = np.pad(es, (7, 7), mode="edge")
    puncak = np.max(np.lib.stride_tricks.sliding_window_view(pad, 15), axis=1)
    return np.clip(puncak - es, 0, 30)


def _lembah(es):
    n = len(es); pad = np.pad(es, (3, 3), mode="edge")
    win = np.lib.stride_tricks.sliding_window_view(pad, 7)
    return np.where(es <= win.min(axis=1) + 1e-9)[0]


def selaraskan(kata, a, b, es, dalam=None):
    """Bagi kata (daftar teks) di jendela frame [a, b) menjadi (mulai, akhir) frame lewat Viterbi pada lembah energi."""
    n = len(kata)
    if n == 0: return []
    if n == 1: return [(a, b)]
    w = np.array([bobot(k) for k in kata]); cum = np.cumsum(w) / w.sum()
    dur = b - a
    harap = a + cum[:-1] * dur                       # posisi batas bila lama proporsional
    ed = dalam if dalam is not None else _depth(es)
    lemb = [i for i in _lembah(es) if a + 3 < i < b - 3]
    kand = sorted(set(lemb) | {int(round(h)) for h in harap})
    kand = np.array([k for k in kand if a + 2 < k < b - 2] or [int(round(h)) for h in harap])
    C = len(kand); dep = ed[kand]
    ek = w / w.sum() * dur                           # lama harapan tiap kata (frame)
    INF = 1e12
    # biaya[k][c] = biaya terbaik bila batas ke-k berada di kandidat c
    best = np.full((n - 1, C), INF); asal = np.zeros((n - 1, C), dtype=int)
    dur0 = (kand - a).astype(float)
    best[0] = ((dur0 - ek[0]) / (0.5 * ek[0] + 3)) ** 2 - 0.12 * dep
    for k in range(1, n - 1):
        sel = kand[None, :] - kand[:, None]          # [prev, cur] lama kata k
        ok = sel >= 3
        sel_f = np.where(ok, sel, 0).astype(float)
        biaya = best[k - 1][:, None] + ((sel_f - ek[k]) / (0.5 * ek[k] + 3)) ** 2
        biaya = np.where(ok, biaya, INF)
        asal[k] = biaya.argmin(axis=0)
        best[k] = biaya.min(axis=0) - 0.12 * dep
    akhir = ((b - kand).astype(float) - ek[-1]) / (0.5 * ek[-1] + 3)
    total = best[-1] + akhir ** 2 + np.where(b - kand >= 3, 0, INF)
    c = int(total.argmin()); batas = [kand[c]]
    for k in range(n - 2, 0, -1):
        c = asal[k][c]; batas.append(kand[c])
    batas = [a] + batas[::-1] + [b]
    return [(batas[i], batas[i + 1]) for i in range(n)]


def jangkar(kata, seg):
    """Tetapkan kata ke potongan bersuara (monoton) dengan DP: tiap potongan >= 1 kata,
    laju bicara kira-kira tetap, dan batas potongan disukai jatuh sesudah tanda baca.
    Mengembalikan daftar indeks kata awal tiap potongan."""
    n, m = len(kata), len(seg)
    if m == 1: return [0]
    w = np.array([bobot(k) for k in kata]); cw = np.concatenate([[0], np.cumsum(w)])
    d = np.array([(b - a) * HOP for a, b in seg])
    jeda = np.array([(seg[i + 1][0] - seg[i][1]) * HOP for i in range(m - 1)])
    laju = d.sum() / w.sum()                         # detik per satuan bobot
    L = 40
    INF = 1e12
    dp = np.full((m + 1, n + 1), INF); pr = np.zeros((m + 1, n + 1), dtype=int)
    dp[0][0] = 0
    for s in range(1, m + 1):
        for i in range(s, n - (m - s) + 1):
            for j in range(max(s - 1, i - L), i):
                if dp[s - 1][j] >= INF: continue
                seg_w = cw[i] - cw[j]
                selisih = (d[s - 1] - laju * seg_w)
                biaya = (selisih / (d[s - 1] + 0.25)) ** 2 * 3.0
                if s - 1 >= 1:   # batas antar potongan ada di antara kata j-1 dan j
                    ada = KUAT.search(kata[j - 1]) is not None
                    sed = (not ada) and SEDANG.search(kata[j - 1]) is not None
                    lama = jeda[s - 2]
                    if ada: biaya -= 1.2 + min(lama, 0.8) * 2
                    elif sed: biaya -= 0.5 + min(lama, 0.5)
                    else: biaya += 1.2 - min(lama, 0.6) * 1.5   # jeda di tengah frasa: boleh, tetapi tidak disukai
                v = dp[s - 1][j] + biaya
                if v < dp[s][i]: dp[s][i] = v; pr[s][i] = j
    i, awal = n, []
    for s in range(m, 0, -1):
        j = pr[s][i]; awal.append(j); i = j
    return awal[::-1]


def selaraskan_naskah(kata, audio):
    """kata: daftar teks. Kembalikan (daftar (kata, mulai_dtk, akhir_dtk), laporan)."""
    x, sr = baca_audio(audio)
    e = amplop(x, sr); es = haluskan(e, 3); ed = _depth(haluskan(e, 3))
    seg = potongan_suara(e)
    total = len(e) * HOP
    lap = {"audio": round(total, 2), "potongan": len(seg), "kata": len(kata)}
    if not seg or len(seg) > len(kata):
        # banyak potongan palsu (audio berisik): gabung yang jedanya terpendek sampai muat
        while seg and len(seg) > len(kata):
            g = min(range(len(seg) - 1), key=lambda i: seg[i + 1][0] - seg[i][1]); seg[g] = (seg[g][0], seg[g + 1][1]); del seg[g + 1]
    if not seg: seg = [(0, len(e))]
    awal = jangkar(kata, seg)
    hasil = []
    for s, (a, b) in enumerate(seg):
        i0, i1 = awal[s], (awal[s + 1] if s + 1 < len(seg) else len(kata))
        for (ka, kb), k in zip(selaraskan(kata[i0:i1], a, b, es, ed), kata[i0:i1]):
            hasil.append((k, ka * HOP, kb * HOP))
    cocok = sum(1 for s in range(1, len(seg)) if (KUAT.search(kata[awal[s] - 1]) or SEDANG.search(kata[awal[s] - 1])))
    lap["batas_cocok_tanda_baca"] = f"{cocok}/{max(len(seg) - 1, 0)}"
    lap["keyakinan"] = "tinggi" if len(seg) > 1 and cocok >= 0.8 * (len(seg) - 1) else "sedang" if len(seg) > 1 else "rendah"
    return hasil, lap


def selaraskan_cue(kata, mulai, akhir, audio_env):
    """Untuk SRT/VTT: bidang kata dalam satu cue dipatahkan pada lembah energi dan cue dipangkas ke bagian bersuara."""
    e, es, ed = audio_env
    a, b = int(mulai / HOP), int(akhir / HOP)
    a2, b2 = max(0, a - 30), min(len(es), b + 30)
    hidup = es[a2:b2] > ambang(es)
    if hidup.any():
        idx = np.where(hidup)[0]
        a = max(a - 30, a2 + int(idx[0]) - 2); b = min(b + 30, a2 + int(idx[-1]) + 3)
        # jangan melenceng terlalu jauh dari cue asli
        a = int(np.clip(a, a - 0, mulai / HOP + 40)); b = int(np.clip(b, akhir / HOP - 40, akhir / HOP + 30))
    if b - a < 3 * len(kata): a, b = int(mulai / HOP), int(akhir / HOP)
    return [(k, ka * HOP, kb * HOP) for (ka, kb), k in zip(selaraskan(kata, a, b, es, ed), kata)]


def bagi_perkiraan(kata, awal, akhir):
    """Tanpa audio: bagi kata di [awal, akhir] menurut bobot suku kata."""
    w = np.array([bobot(k) for k in kata]); c = np.concatenate([[0], np.cumsum(w)]) / w.sum()
    return [(k, awal + c[i] * (akhir - awal), awal + c[i + 1] * (akhir - awal)) for i, k in enumerate(kata)]


def batas_frasa(caps):
    """Dari captions.json: daftar (detik, kekuatan) awal kalimat (2) dan awal frasa sesudah koma (1)."""
    hasil = []
    for i, c in enumerate(caps):
        if i == 0: hasil.append((c["startMs"] / 1000, 2)); continue
        t = caps[i - 1]["text"]
        if KUAT.search(t): hasil.append((c["startMs"] / 1000, 2))
        elif SEDANG.search(t): hasil.append((c["startMs"] / 1000, 1))
    return hasil


def terdekat(waktu, batas, rentang):
    """Batas frasa terdekat (lebih mengutamakan awal kalimat) dalam +-rentang detik; None bila tak ada."""
    pilih = None
    for t, k in batas:
        sel = abs(t - waktu)
        if sel > rentang: continue
        skor = sel - 0.12 * k
        if pilih is None or skor < pilih[0]: pilih = (skor, t, k)
    return pilih[1:] if pilih else None


def siapkan_env(audio):
    """Muat audio sekali dan kembalikan (e, es, ed) untuk selaraskan_cue (SRT/VTT)."""
    x, sr = baca_audio(audio)
    e = amplop(x, sr); es = haluskan(e, 3)
    return e, es, _depth(es)
