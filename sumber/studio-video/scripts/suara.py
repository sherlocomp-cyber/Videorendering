"""Jalur musik + suasana yang mengikuti cerita. Bidang adegan "musik"/"suasana" berlaku sampai
diganti; "hening" mematikan. Nilai awal dari proyek.json ("musik", "suasana")."""
import os
from umum import jalan
import sutradara
import ruang_audio

OTOMATIS = {"tebak": "tegang", "sorot": "tegang", "deduksi": "klimaks", "berkas": "klimaks", "penutup": "klimaks"}

def musik_adegan(i, a):
    jenis = "misteri" if i == 0 or a.get("jenis") == "kasus" else OTOMATIS.get(a.get("jenis"), "investigasi")
    return f"musik-{jenis}.mp3"

def beruang(d, a):
    """adegan yang tampil di ruang detektif 3D dengan efek suasana aktif"""
    return (d.get("efek") and d.get("atmosfer", True) is not False and d.get("sinema", True) is not False and d.get("gaya") != "pena"
            and d.get("mode") != "promosi" and d.get("ruang", True) is not False and not d.get("latar") and not a.get("latar"))

def potongan(d, kunci):
    kini, hasil = d.get(kunci), []
    for i, a in enumerate(d["adegan"]):
        kini = a.get(kunci, kini)
        nama = None if kini in (None, "", "hening") else kini
        # tanpa pilihan "suasana": ruang detektif berbunyi gerimis dan detak jam, sesuai gambarnya
        if kunci == "suasana" and kini is None and beruang(d, a): nama = "ruang"
        if kunci == "musik" and nama == "otomatis": nama = musik_adegan(i, a)
        if kunci == "suasana" and nama == "otomatis": nama = {"malam": "hujan", "kantor": "perapian"}.get(sutradara.latar(a, d))
        if hasil and hasil[-1][0] == nama: hasil[-1][2] = a["selesai"]
        else: hasil.append([nama, a["mulai"], a["selesai"]])
    return [h for h in hasil if h[0]]

def berkas(kunci, nama):
    return nama if kunci == "musik" else f"amb-{nama}.mp3"

def buat(P, d, T):
    """Kembalikan path out/latar.wav, atau None bila tidak ada musik/suasana."""
    kuat = 1 if d.get("narasi") else 3
    vol = {"musik": d.get("volumeMusik", .12) * kuat, "suasana": d.get("volumeSuasana", .06) * kuat}
    cmd, fc, label = ["ffmpeg", "-v", "error", "-y"], [], []
    for kunci in ("musik", "suasana"):
        for nama, mulai, selesai in potongan(d, kunci):
            k, p = len(label), selesai - mulai
            f = min(.6, p / 3)
            sumber = f"{P}/public/{berkas(kunci, nama)}"
            if kunci == "suasana" and nama == "ruang":
                sumber = f"{P}/out/amb-ruang.wav"
                if not os.path.exists(sumber): ruang_audio.buat(sumber)
            cmd += ["-stream_loop", "-1", "-i", sumber]
            fc.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{p},volume={vol[kunci]},"
                      f"afade=t=in:d={f},afade=t=out:st={p - f}:d={f},adelay={int(mulai * 1000)}:all=1[p{k}]")
            label.append(f"[p{k}]")
    if not label: return None
    fc.append("".join(label) + f"amix=inputs={len(label)}:duration=longest:normalize=0,apad[a]")
    keluar = os.path.join(P, "out", "latar.wav")
    jalan(cmd + ["-filter_complex", ";".join(fc), "-map", "[a]", "-t", str(T), keluar])
    return keluar
