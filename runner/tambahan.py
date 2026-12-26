#!/usr/bin/env python3
"""tambahan.py  -- pindahkan berkas unggahan manual di tambahan/ ke sumber/studio-video.
Tujuan: baris "nama -> jalur" di tambahan/TUJUAN.txt; tanpa baris itu, menimpa berkas bernama sama (bila hanya satu).
Berkas terpecah nama.001, nama.002, ... digabung. Penghapusan baru di-commit bangun.py bila uji lulus."""
import os, re, shutil, subprocess, sys

S, T = "sumber/studio-video", "tambahan"

def main():
    os.makedirs(f"{S}/repo/runner", exist_ok=True)
    shutil.copy(__file__, f"{S}/repo/runner/tambahan.py")
    if not os.path.isdir(T): return
    peta = {}
    if os.path.exists(f"{T}/TUJUAN.txt"):
        for b in open(f"{T}/TUJUAN.txt", encoding="utf-8"):
            if "->" in b and not b.startswith("#"):
                n, j = b.split("->", 1); peta[n.strip()] = j.strip()
    grup = {}
    for f in sorted(os.listdir(T)):
        if f in ("BACA.md", "TUJUAN.txt"): continue
        grup.setdefault(re.sub(r"\.\d{3}$", "", f), []).append(f"{T}/{f}")
    for nama, bagian in grup.items():
        tujuan = peta.get(nama)
        if not tujuan:
            sama = [os.path.relpath(os.path.join(r, nama), S) for r, _, fl in os.walk(S) if nama in fl]
            if len(sama) != 1: sys.exit(f"::error::{nama}: tulis tujuannya di tambahan/TUJUAN.txt (nama sama ditemukan: {len(sama)})")
            tujuan = sama[0]
        p = os.path.normpath(os.path.join(S, tujuan))
        if not p.startswith(S + os.sep): sys.exit(f"::error::tujuan di luar skill: {tujuan}")
        nomor = [int(b[-3:]) for b in bagian if re.search(r"\.\d{3}$", b)]
        if nomor and nomor != list(range(1, len(bagian) + 1)): sys.exit(f"::error::{nama}: potongan belum lengkap")
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "wb") as out:
            for b in bagian:
                with open(b, "rb") as i: shutil.copyfileobj(i, out)
        subprocess.run(["git", "rm", "-q", "-f", "--", *bagian], check=True)
        print("dipasang:", nama, "->", tujuan)

if __name__ == "__main__":
    main()
