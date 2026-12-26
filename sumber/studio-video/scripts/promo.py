"""Pemeriksaan mode promosi ("mode": "promosi"). periksa(d) -> (salah, saran). Dipanggil cek.py."""
import re

JENIS = ("produk", "gejala", "kriteria", "cocok", "jujur", "ajakan")
HUBUNGAN = ("affiliate", "toko-sendiri", "endorse")
WAJIB_IZIN = ("kosmetik", "suplemen", "pangan")
KLAIM = re.compile(r"100\s*%|\b(paling|nomor\s*(?:1|satu)|no\.\s*1|termurah|terbaik|dijamin|pasti|ampuh|menyembuhkan|sembuh|mengobati|permanen|instan|tanpa efek samping|stok tinggal|hari ini saja|buruan)\b", re.I)
LUAR = re.compile(r"wa\.me|whatsapp|https?://|www\.|\b08\d{8,}", re.I)

def teks_adegan(a):
    """Semua teks yang tampil di layar satu adegan promosi (selain teks/sub/butir)."""
    hasil = [a.get("tombol", "")] + list(a.get("cocok", [])) + list(a.get("tidak", []))
    for x in a.get("poin", []): hasil += [x.get("teks", ""), x.get("sebab", "")]
    return [str(x) for x in hasil if x]

def periksa(d):
    salah, saran = [], []
    ad = d["adegan"]
    promo = d.get("mode") == "promosi"
    for i, a in enumerate(ad):
        j = a.get("jenis")
        if j not in JENIS: continue
        if not promo: salah.append(f'adegan {i}: jenis {j} hanya untuk "mode": "promosi"'); continue
        if j == "produk" and not a.get("file"): salah.append(f"adegan {i}: produk butuh file (foto/video barang asli)")
        if j == "gejala" and not 2 <= len(a.get("butir", [])) <= 4: salah.append(f"adegan {i}: gejala butuh butir[] 2-4")
        if j == "kriteria" and not (2 <= len(a.get("poin", [])) <= 3 and all(x.get("teks") for x in a["poin"])): salah.append(f"adegan {i}: kriteria butuh poin[] 2-3 berisi teks")
        if j == "cocok" and not (2 <= len(a.get("poin", [])) <= 4 and all(x.get("teks") and x.get("hasil") in ("ya", "tidak", "cek") for x in a["poin"])): salah.append(f'adegan {i}: cocok butuh poin[] 2-4 berisi teks dan hasil "ya"/"tidak"/"cek"')
        if j == "jujur" and not (a.get("cocok") and a.get("tidak")): salah.append(f"adegan {i}: jujur butuh cocok[] dan tidak[] (keduanya berisi)")
        if j == "ajakan" and not a.get("tombol"): salah.append(f"adegan {i}: ajakan butuh tombol")
    if not promo: return salah, saran
    p = d.get("promosi") or {}
    if p.get("hubungan") not in HUBUNGAN: salah.append(f"promosi.hubungan wajib salah satu: {', '.join(HUBUNGAN)}")
    kat = str(p.get("kategori", "")).lower()
    if not kat: salah.append("promosi.kategori wajib diisi (mis. rumah-tangga, elektronik, alat-tulis, fashion, kosmetik, suplemen, pangan)")
    if kat == "obat": salah.append("kategori obat: jangan dibuatkan video promosi")
    if kat in WAJIB_IZIN and not p.get("izinEdar"): salah.append(f"kategori {kat}: isi promosi.izinEdar dengan nomor izin dari label (BPOM/PIRT)")
    if not any(a.get("jenis") == "produk" and a.get("file") for a in ad): salah.append("mode promosi butuh minimal satu adegan produk dengan foto/video barang asli")
    if ad[-1].get("jenis") != "ajakan": saran.append("promosi: adegan terakhir sebaiknya 'ajakan' (satu ajakan saja)")
    if sum(1 for a in ad if a.get("jenis") == "ajakan") > 1: saran.append("promosi: ajakan lebih dari satu, sisakan satu")
    for j, apa in (("gejala", "kebutuhan penonton"), ("kriteria", "edukasi cara memilih"), ("jujur", "batasan barang")):
        if not any(a.get("jenis") == j for a in ad): saran.append(f"promosi: belum ada adegan '{j}' ({apa})")
    urut = [a.get("jenis") for a in ad]
    if "kriteria" in urut and "produk" in urut and urut.index("produk") < urut.index("kriteria"):
        saran.append("promosi: barang muncul sebelum edukasi 'kriteria'; ajarkan dulu, baru tunjukkan")
    total = ad[-1]["selesai"]
    tampil = sum(a["selesai"] - a["mulai"] for a in ad if a.get("file") and a.get("jenis") in ("produk", "cocok", "ajakan", "gambar"))
    if tampil < total * 0.3: saran.append(f"promosi: barang asli tampil {tampil / total:.0%} dari durasi, target minimal 30%")
    if total > 60: saran.append(f"promosi: {total:.0f} detik terlalu panjang, targetkan 30-45 detik")
    if d.get("watermark"): saran.append('promosi: kosongkan watermark (""); logo tempelan bisa dianggap konten tidak orisinal')
    if d.get("intro"): saran.append("promosi: matikan opening (intro null) agar hook langsung tampil")
    h = d.get("thumbnail") or {}
    semua = [("thumbnail", " ".join(str(h.get(k, "")) for k in ("judul", "label")))]
    for i, a in enumerate(ad):
        isi = [str(a.get(k, "")) for k in ("teks", "sub", "salah", "benar", "vo", "kesimpulan", "rahasia", "kaligrafi")] + [str(x) for x in a.get("butir", [])] + teks_adegan(a)
        semua.append((f"adegan {i}", " | ".join(x for x in isi if x)))
    for tempat, isi in semua:
        for m in sorted({m[0].lower() for m in KLAIM.finditer(isi)}):
            saran.append(f"promosi: {tempat} memakai '{m}', klaim/desakan berisiko; ganti dengan fakta yang bisa dibuktikan")
        if LUAR.search(isi): saran.append(f"promosi: {tempat} mengarahkan keluar aplikasi (link/nomor/WA); hapus")
        if re.search(r"\bRp\s?\d", isi): saran.append(f"promosi: {tempat} menyebut harga; harga cepat berubah, pastikan sama saat unggah dan sebut syaratnya")
    return salah, saran
