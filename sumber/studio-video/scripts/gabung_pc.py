#!/usr/bin/env python3
"""gabung_pc.py <keluaran.zip> <a-pc.zip> <b-pc.zip> ...
Menyatukan beberapa paket PC menjadi satu zip dengan RENDER-SEMUA.bat."""
import sys, zipfile

BAT = r"""@echo off
cd /d "%~dp0"
set PYTHONUTF8=1
set PY=python
where py >nul 2>nul && set PY=py -3
set GAGAL=
for /d %%D in (*-pc) do call :satu "%%D"
echo.
if defined GAGAL (echo Gagal:%GAGAL%) else echo SEMUA SELESAI.
if exist "%USERPROFILE%\Videos\Hasil Studio Video" start "" "%USERPROFILE%\Videos\Hasil Studio Video"
pause
exit /b
:satu
echo === %~1 ===
pushd "%~1"
if not exist node_modules\.siap (call npm ci --no-audit --no-fund && echo ok> node_modules\.siap)
%PY% scripts\render.py . || set GAGAL=%GAGAL% %~1
popd
exit /b
"""

if __name__ == "__main__":
    if len(sys.argv) < 3: sys.exit(__doc__)
    keluar, masuk = sys.argv[1], sys.argv[2:]
    folder = set()
    with zipfile.ZipFile(keluar, "w", zipfile.ZIP_DEFLATED) as z:
        for m in masuk:
            with zipfile.ZipFile(m) as a:
                atas = {n.split("/")[0] for n in a.namelist() if "/" in n}
                if atas & folder: sys.exit(f"nama video ganda: {', '.join(atas & folder)}")
                folder |= atas
                for n in a.namelist():
                    if n.split("/")[0].endswith("-pc"): z.writestr(n, a.read(n))
        z.writestr("RENDER-SEMUA.bat", BAT.replace("\n", "\r\n"))
    print(f"paket gabungan: {keluar} ({len(folder)} video) | ekstrak, lalu klik dua kali RENDER-SEMUA.bat")
