#!/usr/bin/env python3
"""buat_repo.py <keluaran.zip>  -- paket pemasangan repo videorendering (sekali saja, atau saat mesin-render diperbarui).
Isi: .github/workflows/, runner/, skill/, jobs/, README.md (brand diambil dari .skill di skill/, tidak disalin).
Ekstrak ke akar repo, commit, push, lalu unggah .skill ke skill/."""
import os, sys, zipfile
AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) < 2: sys.exit(__doc__)
n = 0
with zipfile.ZipFile(sys.argv[1], "w", zipfile.ZIP_DEFLATED) as z:
    for sumber, tujuan in ((f"{AKAR}/repo", ""),):
        for akar, dirs, files in os.walk(sumber):
            dirs[:] = [x for x in dirs if x != "__pycache__"]
            for f in files:
                if f == ".dirapikan": continue
                z.write(os.path.join(akar, f), tujuan + os.path.relpath(os.path.join(akar, f), sumber).replace(os.sep, "/")); n += 1
    z.writestr("VERSI", open(f"{AKAR}/VERSI").read())
print(f"{sys.argv[1]}: {n} berkas ({os.path.getsize(sys.argv[1])/1e6:.1f} MB)")
