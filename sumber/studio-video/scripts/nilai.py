#!/usr/bin/env python3
"""nilai.py <proyek>  -- rapor mutu dari proyek.json: hanya hal yang bisa diukur. Tidak menilai keindahan gambar."""
import json, sys
import sutradara as s

def nilai(d):
    ad = d["adegan"]; n = len(ad)
    def porsi(f): return sum(1 for i, a in enumerate(ad) if f(i, a)) / n
    teks = lambda a: " ".join(str(a.get(k, "")) for k in ("teks", "sub", "salah", "benar", "kesimpulan")) + " " + " ".join(map(str, a.get("butir", [])))
    T = [s.transisi(ad, i) for i in range(1, n)]; L = [s.latar(a, d) for a in ad]
    ulang_l = sum(1 for i in range(3, n) if len(set(L[i-3:i+1])) == 1)
    ulang_t = sum(1 for i in range(1, len(T)) if T[i] == T[i-1])
    return {
        "keterbacaan (durasi cukup)": porsi(lambda i, a: a["selesai"] - a["mulai"] >= len(teks(a).split()) / 3 + 0.8),
        "kepadatan teks (<=14 kata)": porsi(lambda i, a: len(teks(a).split()) <= 14),
        "variasi latar": 1 - ulang_l / max(1, n - 3),
        "variasi transisi": 1 - ulang_t / max(1, len(T) - 1),
        "variasi jenis adegan": min(1, len({a.get("jenis") for a in ad}) / min(n, 5)),
        "visual penjelas": porsi(lambda i, a: a.get("jenis") not in ("judul", "teks", "kutipan") or a.get("ilustrasi") or a.get("benda") or a.get("file")),
        "tokoh tidak dominan": min(1, 1.6 - porsi(lambda i, a: bool(a.get("karakter")))),
        "hook singkat": 1.0 if ad[0]["selesai"] <= 3.5 else 0.5,
    }

if __name__ == "__main__":
    d = json.load(open(f"{sys.argv[1] if len(sys.argv) > 1 else '.'}/src/proyek.json", encoding="utf-8"))
    for k, v in nilai(d).items(): print(f"NILAI {v * 10:4.1f}/10  {k}" + ("  <- perbaiki" if v < 0.8 else ""))
    print("Catatan: kualitas gambar, 3D, dan transisi hanya bisa dinilai dari cek.jpg atau video.")
