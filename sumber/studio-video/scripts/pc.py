"""Bantuan render di PC pengguna: GPU, jumlah tab, jendela Windows. Di repo (Linux) tidak mengubah apa pun."""
import ctypes, os, subprocess, sys

WINDOWS = os.name == "nt"

def jendela():
    """Matikan QuickEdit (klik di jendela membekukan render, judul 'Select ...') dan cegah PC tidur."""
    if not WINDOWS: return
    try:
        k = ctypes.windll.kernel32
        h, mode = k.GetStdHandle(-10), ctypes.c_uint32()
        if k.GetConsoleMode(h, ctypes.byref(mode)):
            k.SetConsoleMode(h, (mode.value & ~0x40) | 0x80)
        k.SetThreadExecutionState(0x80000000 | 0x00000001)  # berlaku selama proses hidup
    except (AttributeError, OSError): pass

def ram_bebas_gb():
    if not WINDOWS: return None
    class M(ctypes.Structure):
        _fields_ = [("panjang", ctypes.c_uint32), ("beban", ctypes.c_uint32)] + [(n, ctypes.c_uint64) for n in "total bebas a b c d e".split()]
    m = M(); m.panjang = ctypes.sizeof(M)
    return m.bebas / 2**30 if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m)) else None

def tab(core, ram):
    """3/4 core, maks. 8, dan kira-kira 1 tab per 1 GB RAM bebas."""
    n = max(1, min(8, core * 3 // 4))
    return max(1, min(n, int(ram))) if ram else n

def pakai_gpu(pilihan):
    return pilihan == "ya" or (pilihan == "auto" and (WINDOWS or sys.platform == "darwin"))

def argumen_enkoder(nama, q, maks_kbps):
    batas = ["-maxrate", f"{maks_kbps}k", "-bufsize", f"{maks_kbps * 2}k"]
    if nama == "h264_nvenc": return ["-c:v", nama, "-preset", "p5", "-rc", "vbr", "-cq", str(q), "-b:v", "0", *batas, "-pix_fmt", "yuv420p"]
    if nama == "h264_qsv": return ["-c:v", nama, "-preset", "medium", "-global_quality", str(q), "-pix_fmt", "nv12"]
    if nama == "h264_amf": return ["-c:v", nama, "-quality", "quality", "-rc", "cqp", "-qp_i", str(q), "-qp_p", str(q + 2), "-pix_fmt", "yuv420p"]
    return ["-c:v", "libx264", "-preset", "fast", "-crf", str(q), *batas, "-pix_fmt", "yuv420p"]

def pilih_enkoder(gpu):
    """Encoder GPU yang benar-benar bisa mengode (diuji, bukan sekadar terdaftar); selain itu libx264."""
    if gpu:
        for nama in ("h264_nvenc", "h264_qsv", "h264_amf"):  # NVIDIA, Intel, AMD
            uji = ["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "color=s=1080x1920:r=30:d=0.5", *argumen_enkoder(nama, 19, 8000), "-f", "null", "-"]
            if subprocess.run(uji, capture_output=True).returncode == 0: return nama
    return "libx264"
