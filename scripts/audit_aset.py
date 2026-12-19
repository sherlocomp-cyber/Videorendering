#!/usr/bin/env python3
"""Audit struktur skill dan aset lokal tanpa mengubah proyek."""
from pathlib import Path
import json, sys, subprocess, xml.etree.ElementTree as ET
ROOT = Path(__file__).resolve().parents[1]
errors, warns, ok = [], [], []
for rel in ['SKILL.md','references','scripts','template/src','brand','template/src/OverlayAset.tsx','scripts/validasi_proyek.py']:
    if not (ROOT/rel).exists(): errors.append(f"hilang: {rel}")
for f in ROOT.rglob('*.json'):
    if 'node_modules' in f.parts: continue
    try: json.loads(f.read_text(encoding='utf-8')); ok.append(f"JSON {f.relative_to(ROOT)}")
    except Exception as e: errors.append(f"JSON rusak {f.relative_to(ROOT)}: {e}")
for f in (ROOT/'scripts').glob('*.py'):
    try: compile(f.read_text(encoding='utf-8'), str(f), 'exec'); ok.append(f"PY {f.name}")
    except Exception as e: errors.append(f"Python {f.name}: {e}")
svg_files = list((ROOT/'brand/assets/svg').glob('*.svg'))
if len(svg_files) < 20: warns.append(f'jumlah SVG hanya {len(svg_files)}; target pustaka v2.1 minimal 20')
for f in svg_files:
    s=f.read_text(encoding='utf-8')
    try:
        root = ET.fromstring(s)
        if not root.tag.endswith('svg') or root.attrib.get('viewBox') != '0 0 100 100': raise ValueError('root/viewBox tidak sesuai')
        ok.append(f"SVG {f.name}")
    except Exception as e: errors.append(f"SVG tidak valid {f.name}: {e}")
for f in ['brand/logo-sherlocomp.png','brand/opening-3s.mp4','brand/sherlocomp-opening.mp4','template/src/OverlayAset.tsx']:
    if not (ROOT/f).exists(): warns.append(f"aset brand tidak ditemukan: {f}")
for f in (ROOT/'brand/audio').glob('*'):
    if f.is_file() and f.stat().st_size < 2048: warns.append(f"audio sangat kecil, cek manual: {f.name}")

# --- uji kontrak (v2.1.1): hal yang dulu lolos audit tetapi rusak saat dipakai ---
import re
sys.path.insert(0, str(ROOT/'scripts'))
try:
    from validasi_proyek import validasi, OVERLAY
    ov = ROOT/'template/src/OverlayAset.tsx'
    if ov.exists():
        daftar = set(re.findall(r"'([a-z-]+)'", ov.read_text(encoding='utf-8').split('DAFTAR_OVERLAY')[1].split('] as const')[0]))
        if daftar != OVERLAY: errors.append(f"daftar overlay tak sinkron: tsx-validator={sorted(daftar ^ OVERLAY)}")
        if daftar != {f.stem for f in svg_files}: errors.append(f"daftar overlay tidak sama dengan file SVG: {sorted(daftar ^ {f.stem for f in svg_files})}")
    if 'OverlayAset' not in (ROOT/'template/src/Video.tsx').read_text(encoding='utf-8'): errors.append('OverlayAset tidak dipakai Video.tsx (SVG tidak bisa dipanggil dari proyek.json)')
    import tempfile, shutil
    for nama in ('contoh/kasus.json', 'template/src/proyek.json'):
        with tempfile.TemporaryDirectory() as td:
            (Path(td)/'src').mkdir(); shutil.copy(ROOT/nama, Path(td)/'src/proyek.json')
            shutil.copytree(ROOT/'brand', Path(td)/'public', dirs_exist_ok=True)
            shutil.copytree(ROOT/'brand/assets', Path(td)/'public/assets', dirs_exist_ok=True)
            for f in (ROOT/'brand/audio').glob('*'): shutil.copy(f, Path(td)/'public'/f.name)
            e, _ = validasi(Path(td)/'src/proyek.json')
            (errors if e else ok).append(f"{'validasi ' + nama + ' gagal: ' + e[0] if e else 'validasi ' + nama}")
except Exception as e:
    errors.append(f'uji kontrak gagal dijalankan: {e!r}')
sk = (ROOT/'SKILL.md').read_text(encoding='utf-8')
if '16/20' in sk: errors.append('SKILL.md masih menyebut rubrik 16/20; rubrik.md memakai 32/40')
print(f"AUDIT STUDIO-VIDEO | {len(ok)} lolos | {len(warns)} peringatan | {len(errors)} error")
for x in ok: print('OK   ',x)
for x in warns: print('CEK  ',x)
for x in errors: print('ERROR',x)
sys.exit(1 if errors else 0)
