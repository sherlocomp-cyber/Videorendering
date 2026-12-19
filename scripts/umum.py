import glob, json, os, subprocess, sys

def jalan(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode:
        sys.exit("GAGAL: " + " ".join(map(str, cmd[:6])) + "\n" + (r.stderr or r.stdout)[-2500:])
    return r.stdout

def durasi(f):
    return float(jalan(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).strip())

def punya_audio(f):
    return bool(jalan(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", f]).strip())

def browser():
    """Argumen --browser-executable bila ada Chromium lokal (sandbox Claude tidak bisa mengunduh)."""
    for pola in ["/opt/pw-browsers/chromium_headless_shell-*/*/headless_shell",
                 "/opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell",
                 os.path.expanduser("~/.cache/ms-playwright/chromium_headless_shell-*/*/*headless*shell")]:
        h = sorted(glob.glob(pola))
        if h:
            return ["--browser-executable=" + h[-1]]
    return []

def baca(proyek):
    with open(os.path.join(proyek, "src", "proyek.json"), encoding="utf-8") as f:
        return json.load(f)


def cpu_konkuren():
    """Jumlah tab render paralel: setengah inti CPU, antara 1 dan 4."""
    return max(1, min(4, (os.cpu_count() or 2) // 2))


def ukur_keras(f, sasaran):
    """Filter loudnorm lintasan-kedua (linear) dari hasil ukur lintasan-pertama; '' bila audio hening."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-vn", "-af", sasaran + ":print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    try:
        m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
        if float(m["input_i"]) <= -60: return ""
    except (ValueError, KeyError): return ""
    return (f"{sasaran}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
            f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")


def lead_dtk(d, i):
    """Detik visual adegan i mendahului suara; sama dengan jadwal() di template/src/jadwal.ts."""
    if i == 0: return 0.0
    fps = d["fps"]; a = d["adegan"]
    lead = max(0, round(float(d.get("dahulu", 0.33 if d.get("sinema", True) is not False else 0.13)) * fps))
    dari0 = round(a[i]["mulai"] * fps); dur0 = max(1, round(a[i]["selesai"] * fps) - dari0)
    return min(lead, dari0, dur0 + 20) / fps


def lamaBeku_dtk(d, i):
    """Frame fase pena adegan i (cermin lamaBeku di tinta.tsx; dur = durasi jadwal() termasuk lead)."""
    fps = d["fps"]; a = d["adegan"][i]; lead = round(lead_dtk(d, i) * fps)
    dur = max(1, round(a["selesai"] * fps) - round(a["mulai"] * fps)) + lead
    if a.get("beku") is not None: return min(round(a["beku"] * fps), dur * 6 // 10)
    if a.get("jenis") == "tebak": return round(0.45 * fps)
    return round(min(1.1 * fps, dur * 0.22))
