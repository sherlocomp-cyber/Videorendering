#!/usr/bin/env python3
"""uji_cache.py <folder-skill> (perlu ffmpeg, tanpa npm): jalankan render.py sungguhan dengan `npx` tiruan, hitung potongan yang dirender ulang."""
import json, os, shutil, subprocess, sys, tempfile
S = os.path.abspath(sys.argv[1]); T = tempfile.mkdtemp(); P = f"{T}/p"; os.makedirs(f"{T}/bin")
open(f"{T}/bin/npx", "w").write('''#!/usr/bin/env python3
import os, subprocess, sys
a = sys.argv[2:]
if a[0] == "bundle": os.makedirs(".bundle", exist_ok=True); open(".bundle/index.html", "w").write("x")
elif a[0] == "still": subprocess.run(["ffmpeg","-v","error","-y","-f","lavfi","-i","color=s=108x192","-frames:v","1",a[3]], check=True)
else:
    s, e = map(int, [x for x in a if x.startswith("--frames=")][0][9:].split("-"))
    subprocess.run(["ffmpeg","-v","error","-y","-f","lavfi","-i","color=s=108x192:r=10","-frames:v",str(e-s+1),"-c:v","libx264","-preset","ultrafast",a[3]], check=True)
''')
os.chmod(f"{T}/bin/npx", 0o755)
env = dict(os.environ, PATH=f"{T}/bin:{os.environ['PATH']}", PYTHONDONTWRITEBYTECODE="1", BRAND_DIR=f"{S}/brand")
subprocess.run([sys.executable, f"{S}/scripts/siapkan.py", P], check=True, capture_output=True)
import glob
for f in glob.glob(f"{S}/brand/*.mp4") + glob.glob(f"{S}/brand/audio/*.mp3"): shutil.copy(f, f"{P}/public/{os.path.basename(f)}")  # seperti runner
asli = json.load(open(f"{P}/src/proyek.json"))
asli["musik"] = None; asli["fps"] = 10; asli["intro"] = None; asli["adegan"][0].pop("sfx", None)
def render():
    r = subprocess.run([sys.executable, "scripts/render.py", ".", "--per", "5"], cwd=P, env=env, capture_output=True, text=True)
    if r.returncode or "SELESAI" not in r.stdout: sys.exit(r.stdout + r.stderr)
    return r.stdout.count(" ok ("), "bundel dibangun ulang" in r.stdout
def tulis(d): json.dump(d, open(f"{P}/src/proyek.json", "w"))
tulis(asli); print("render pertama      :", render()[0], "potongan")
def coba(nama, ubah, harap):
    tulis(asli); render(); d = json.loads(json.dumps(asli)); ubah(d); tulis(d); n, b = render()
    print(("LULUS" if harap(n) else "GAGAL"), f"{nama:20}: {n} dirender ulang, bundel {'baru' if b else 'sama'}")
coba("tanpa perubahan", lambda d: None, lambda n: n == 0)
coba("thumbnail", lambda d: d["thumbnail"].update(judul="Baru"), lambda n: n == 0)
coba("volume musik", lambda d: d.update(volumeMusik=0.3), lambda n: n == 0)
coba("sfx satu adegan", lambda d: d["adegan"][1].update(sfx="kertas"), lambda n: n == 0)
coba("teks adegan akhir", lambda d: d["adegan"][-1].update(teks="Bagikan"), lambda n: 0 < n < 5)
coba("watermark", lambda d: d.update(watermark="X"), lambda n: n == 5)
coba("jumlah petunjuk", lambda d: d["adegan"][3].pop("petunjuk"), lambda n: n == 5)
shutil.rmtree(T)
