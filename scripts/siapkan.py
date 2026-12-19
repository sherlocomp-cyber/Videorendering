#!/usr/bin/env python3
"""siapkan.py <folder-proyek> [asset...]  -- salin template, asset, brand, lalu npm install."""
import os, shutil, sys
from pathlib import Path
from umum import jalan
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) < 2: sys.exit(__doc__)
P = sys.argv[1]
if not os.path.exists(os.path.join(P, "package.json")):
    shutil.copytree(os.path.join(SKILL, "template"), P, dirs_exist_ok=True)
    shutil.copytree(os.path.join(SKILL, "scripts"), os.path.join(P, "scripts"), dirs_exist_ok=True, ignore=shutil.ignore_patterns("__pycache__"))
pub = os.path.join(P, "public"); os.makedirs(pub, exist_ok=True)
brand = Path(SKILL) / "brand"
asset = list(sys.argv[2:]) + ([os.path.join(str(brand), f) for f in os.listdir(brand)] if os.path.isdir(brand) else [])
au = os.path.join(str(brand), "audio")
asset += [os.path.join(au, f) for f in os.listdir(au)] if os.path.isdir(au) else []
for a in asset:
    if os.path.isdir(a): continue
    nama = os.path.basename(a).replace(" ", "-")
    shutil.copy(a, os.path.join(pub, nama)); print("asset:", nama)
# Salin aset bertingkat dengan struktur folder; sebelumnya brand/assets/svg tidak ikut tersalin.
for src in (brand / 'assets').rglob('*') if os.path.isdir(os.path.join(str(brand), 'assets')) else []:
    if src.is_file() and src.suffix.lower() == '.svg':  # preview PNG/ASSET_GUIDE.md tidak perlu ikut ke bundle
        rel = src.relative_to(brand / 'assets')
        dst = os.path.join(pub, 'assets', str(rel))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(src, dst)
        print('asset:', 'assets/' + str(rel))
if not os.path.isdir(os.path.join(P, "node_modules")):
    print("npm install (1-2 menit)...", flush=True)
    jalan(["npm", "install", "--no-audit", "--no-fund"], cwd=P, timeout=280)
print("siap:", P)
