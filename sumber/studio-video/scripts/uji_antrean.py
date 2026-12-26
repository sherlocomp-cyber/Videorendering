#!/usr/bin/env python3
"""uji_antrean.py <folder-skill>: uji runner/antrean.py di repo git tiruan (perlu git, tanpa jaringan)."""
import os, subprocess, sys, tempfile
S = os.path.abspath(sys.argv[1]); T = tempfile.mkdtemp(); R = f"{T}/repo"
def sh(*a, cwd=R, env=None): return subprocess.run(a, cwd=cwd, env=env, check=True, capture_output=True, text=True).stdout.strip()
sh("git", "init", "-q", "--bare", "-b", "main", f"{T}/asal", cwd=T); sh("git", "clone", "-q", f"{T}/asal", R, cwd=T)
env = dict(os.environ, GITHUB_REF_NAME="main", GITHUB_OUTPUT=f"{T}/out", GITHUB_EVENT_NAME="push", PYTHONDONTWRITEBYTECODE="1")
def tulis(f, isi):
    os.makedirs(os.path.dirname(f"{R}/{f}"), exist_ok=True); open(f"{R}/{f}", "w").write(isi)
def unggah(f, isi):
    tulis(f, isi); sh("git", "add", "-A"); sh("git", "-c", "user.name=u", "-c", "user.email=u@u", "commit", "-qm", "unggah"); sh("git", "push", "-q", "origin", "HEAD:main")
def antrean(*a, **e): return sh(sys.executable, f"{S}/repo/runner/antrean.py", *a, env=dict(env, **e))
def matriks(**e):
    open(f"{T}/out", "w").close(); antrean("temukan", **e); return open(f"{T}/out").read().split("\n")[0]
def ada(f): return f in sh("git", "ls-tree", "-r", "--name-only", "origin/main").split()
def lapor(nama, ok): print(("LULUS " if ok else "GAGAL ") + nama)
unggah("skill/a.skill", "v1"); unggah("jobs/x.zip", "paket1"); unggah("jobs/y.zip.001", "p1"); unggah("jobs/y.zip.002", "p2")
lapor("paket utuh dan terpecah ditemukan", '"x", "y"' in matriks())
antrean("gagal", "x", antrean("sidik", "x")); lapor("penanda gagal dibuat", ada("jobs/x.gagal"))
lapor("paket gagal dilewati", '"x"' not in matriks())
lapor("Run workflow mencoba lagi", '"x"' in matriks(GITHUB_EVENT_NAME="workflow_dispatch"))
unggah("skill/a.skill", "v2"); lapor("skill baru: dicoba lagi", '"x"' in matriks())
unggah("skill/a.skill", "v1"); unggah("jobs/x.zip", "paket2"); lapor("paket baru: dicoba lagi", '"x"' in matriks())
lama = antrean("sidik", "x"); unggah("jobs/x.zip", "revisi saat render"); sh("git", "reset", "-q", "--hard", "HEAD~1")
antrean("selesai", "x", lama); lapor("revisi saat render tidak terhapus", ada("jobs/x.zip"))
antrean("selesai", "x", antrean("sidik", "x")); lapor("paket selesai dan penanda terhapus", not ada("jobs/x.zip") and not ada("jobs/x.gagal"))
antrean("selesai", "y", antrean("sidik", "y")); lapor("bagian terpecah terhapus", not ada("jobs/y.zip.001") and not ada("jobs/y.zip.002"))
