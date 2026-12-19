#!/usr/bin/env python3
"""Validasi struktur proyek.json sebelum Remotion bundle/render."""
from pathlib import Path
import json, math, sys

JENIS = {'judul','teks','langkah','banding','gambar','custom','daftar','angka','kutipan','penutup',
         'papan','berkas','sorot','jejak','telegram','kasus','tersangka','tebak','deduksi'}
FORMAT = {'9:16','16:9','1:1','4:5'}
TEMA = {'kasus','malam','cetakbiru','sandi','london','hujan','meja','siang','pastel','detektif','gelap','cerah','neon','islami','minimal'}
KARAKTER = {'detektif','asisten','duo','murid','murida'}
OVERLAY = {'kaca-pembesar','sidik-jari','pin-bukti','berkas','jam-saku','benang-merah','kunci','cap-terpecahkan',
           'smartphone','kamera','wifi','baterai','cloud','perisai','ai-chip','dokumen-scan','cek','peringatan','panah-alur','timeline'}
INTRO_POSISI = {'awal','akhir'}

def validasi(path):
    p = Path(path).resolve(); errors=[]; warns=[]
    if p.is_dir(): project_root=p; source=p/'src'/'proyek.json'
    else:
        source=p
        project_root=p.parent.parent if p.parent.name=='src' else p.parent
    try: d=json.loads(source.read_text(encoding='utf-8'))
    except Exception as e: return [f'proyek.json tidak dapat dibaca: {e}'], []
    if not isinstance(d,dict): return ['akar proyek.json harus berupa object JSON'], []
    if not isinstance(d.get('judul'),str) or not d['judul'].strip(): errors.append('judul wajib berupa teks nonkosong')
    if d.get('format') not in FORMAT: errors.append(f"format harus salah satu: {', '.join(sorted(FORMAT))}")
    fps=d.get('fps')
    if not isinstance(fps,(int,float)) or isinstance(fps,bool) or fps not in (24,25,30,50,60): errors.append('fps harus 24, 25, 30, 50, atau 60')
    if d.get('platform') is not None and not (isinstance(d['platform'],list) and all(isinstance(x,str) for x in d['platform'])): errors.append('platform harus array teks, mis. ["tiktok"]')
    if d.get('tema') is not None and d['tema'] not in TEMA: warns.append(f"tema tidak dikenal: {d['tema']!r}; dipakai 'kasus' (tema juga diabaikan bila sinema aktif)")
    scenes=d.get('adegan')
    if not isinstance(scenes,list) or not scenes: errors.append('adegan harus berupa array yang tidak kosong'); scenes=[]
    def file_ok(rel, label):
        if not isinstance(rel,str) or not rel.strip(): errors.append(f'{label}: path harus berupa teks nonkosong'); return
        q=Path(rel)
        if q.is_absolute() or '..' in q.parts: errors.append(f'{label}: path absolut/keluar folder dilarang ({rel})'); return
        target=project_root/'public'/q
        if not target.is_file(): errors.append(f'{label}: file tidak ditemukan di public/{rel}')
    prev=None
    for i,a in enumerate(scenes):
        tag=f'adegan[{i}]'
        if not isinstance(a,dict): errors.append(f'{tag} harus berupa object'); continue
        if a.get('jenis') not in JENIS: errors.append(f"{tag}.jenis tidak dikenal: {a.get('jenis')!r}")
        for k in ('mulai','selesai'):
            v=a.get(k)
            if not isinstance(v,(int,float)) or isinstance(v,bool) or not math.isfinite(v): errors.append(f'{tag}.{k} harus angka finite')
        if not all(isinstance(a.get(k),(int,float)) and not isinstance(a.get(k),bool) and math.isfinite(a[k]) for k in ('mulai','selesai')): continue
        if a['mulai'] < 0 or a['selesai'] <= a['mulai']: errors.append(f'{tag}: waktu harus >=0 dan selesai > mulai')
        if i==0 and abs(a['mulai'])>0.001: errors.append('adegan pertama harus dimulai dari 0 detik')
        if prev is not None and abs(a['mulai']-prev)>0.05: errors.append(f'{tag}: celah/tumpang tindih timeline ({prev} ke {a["mulai"]})')
        prev=a['selesai']
        if not isinstance(a.get('teks',''),str): errors.append(f'{tag}.teks harus berupa teks')
        if a.get('file'): file_ok(a['file'],f'{tag}.file')
        if a.get('jenis') in ('papan','jejak','tersangka','tebak','deduksi'):
            if not isinstance(a.get('butir'),list) or not a['butir']: errors.append(f'{tag}: jenis {a["jenis"]} memerlukan butir[]')
        if a.get('jenis')=='sorot' and not isinstance(a.get('rahasia'),str): errors.append(f'{tag}: sorot memerlukan rahasia')
        if a.get('jenis')=='deduksi' and not isinstance(a.get('kesimpulan'),str): errors.append(f'{tag}: deduksi memerlukan kesimpulan')
        if a.get('jenis')=='custom' and not isinstance(a.get('nama'),str): errors.append(f'{tag}: custom memerlukan nama')
        if a.get('jenis')=='daftar':
            b=a.get('butir')
            if not isinstance(b,list) or not b or not all(isinstance(x,str) for x in b): errors.append(f'{tag}: daftar memerlukan butir[] berisi teks')
            elif len(b)>4: warns.append(f'{tag}: daftar {len(b)} butir; maksimal 4 agar terbaca')
        if a.get('jenis')=='langkah' and (not isinstance(a.get('nomor'),(int,float)) or isinstance(a.get('nomor'),bool)): errors.append(f'{tag}: langkah memerlukan nomor numerik')
        if a.get('jenis')=='gambar' and not a.get('file'): errors.append(f'{tag}: gambar memerlukan file')
        if a.get('jenis') in ('judul','teks','kutipan','penutup','langkah','daftar','angka','banding') and not str(a.get('teks') or '').strip(): warns.append(f'{tag}: jenis {a["jenis"]} tanpa teks layar')
        if a.get('karakter') is not None and a['karakter'] not in KARAKTER: errors.append(f"{tag}.karakter tidak dikenal: {a['karakter']!r}")
        ov=a.get('overlay')
        if ov is not None:
            lst=ov if isinstance(ov,list) else [ov]
            if not all(isinstance(x,str) and x in OVERLAY for x in lst): errors.append(f'{tag}.overlay harus nama dari pustaka SVG: {", ".join(sorted(OVERLAY))}')
            elif len(lst)>2: errors.append(f'{tag}.overlay maksimal 2 ikon per adegan')
            else:
                for x in lst:
                    if not (project_root/'public'/'assets'/'svg'/f'{x}.svg').is_file(): errors.append(f'{tag}.overlay: public/assets/svg/{x}.svg tidak ada (jalankan siapkan.py)')
        if a.get('jenis')=='angka' and not isinstance(a.get('nilai'),(int,float)): errors.append(f'{tag}: angka memerlukan nilai numerik')
        if a.get('jenis')=='banding' and not all(isinstance(a.get(k),str) and a[k].strip() for k in ('salah','benar')): errors.append(f'{tag}: banding memerlukan salah dan benar')
    if scenes and all(isinstance(a,dict) and isinstance(a.get('selesai'),(int,float)) for a in scenes):
        if d.get('narasi'):
            file_ok(d['narasi'],'narasi')
        intro=d.get('intro')
        if intro:
            if not isinstance(intro,dict) or not intro.get('file'): errors.append('intro harus object dengan file')
            else:
                file_ok(intro['file'],'intro.file')
                if intro.get('posisi','awal') not in INTRO_POSISI: errors.append("intro.posisi harus 'awal' atau 'akhir'")
                elif intro.get('posisi','awal')=='awal' and d.get('format') in ('9:16','4:5'): warns.append("intro di awal menunda hook ±3 detik pada video vertikal; pertimbangkan intro.posisi: 'akhir'")
        thumb=d.get('thumbnail')
        if not isinstance(thumb,dict) or not isinstance(thumb.get('judul'),str) or not thumb['judul'].strip(): errors.append('thumbnail.judul wajib diisi')
        if d.get('sinema',True) not in (True,False): errors.append('sinema harus boolean')
        if d.get('caption') is not None and not isinstance(d['caption'],dict): errors.append('caption harus object')
        if d.get('volumeMusik') is not None and (not isinstance(d['volumeMusik'],(int,float)) or not 0<=d['volumeMusik']<=1): errors.append('volumeMusik harus 0..1')
        if d.get('volumeSfx') is not None and (not isinstance(d['volumeSfx'],(int,float)) or not 0<=d['volumeSfx']<=1): errors.append('volumeSfx harus 0..1')
    return errors,warns

if __name__=='__main__':
    if len(sys.argv)<2: sys.exit('Pakai: python scripts/validasi_proyek.py <folder-proyek>')
    errs,warns=validasi(Path(sys.argv[1]))
    for x in warns: print('SARAN:',x)
    for x in errs: print('ERROR:',x)
    if errs: sys.exit(1)
    print('VALID: struktur proyek.json lolos')
