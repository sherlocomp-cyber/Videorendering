// Tekstur kertas asli: serat, bercak umur, tepi tak rata, lipatan. Lembar yang sudah diperiksa
// menyimpan judulnya dalam tinta dan cap, sehingga papan bercerita sejauh mana kasus berjalan.
import * as THREE from 'three';
import {random} from 'remotion';
import p from './proyek.json';

export const lembarKertas = (benih: string, asp: number, isi: any, no: number) => {
  const W = 768, H = Math.round(W * asp), tajam = 1.5;
  const c = document.createElement('canvas'); c.width = W * tajam; c.height = Math.round(H * tajam);
  const g = c.getContext('2d')!;
  g.scale(tajam, tajam);
  const r = (k: string) => random(`${benih}${k}`);
  // tepi sedikit bergerigi
  g.beginPath();
  const sisi: [number, number, number, number][] = [[3, 3, W - 3, 3], [W - 3, 3, W - 3, H - 3], [W - 3, H - 3, 3, H - 3], [3, H - 3, 3, 3]];
  sisi.forEach(([x1, y1, x2, y2], s) => { for (let k = 0; k <= 40; k++) g.lineTo(x1 + ((x2 - x1) * k) / 40 + (r(`x${s}${k}`) - 0.5) * 4, y1 + ((y2 - y1) * k) / 40 + (r(`y${s}${k}`) - 0.5) * 4); });
  g.closePath(); g.clip();
  g.fillStyle = '#f8f2e2'; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 5200; k++) { // serat
    const x = r(`a${k}`) * W, y = r(`b${k}`) * H, s = r(`c${k}`) * 6.3;
    g.strokeStyle = k % 3 ? '#b59d6e' : '#fffdf5'; g.globalAlpha = 0.18; g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(s) * 9, y + Math.sin(s) * 9); g.stroke();
  }
  for (let k = 0; k < 14; k++) { // bercak umur
    g.globalAlpha = 0.1; g.fillStyle = '#9c7436';
    g.beginPath(); g.arc(r(`d${k}`) * W, r(`e${k}`) * H, 2 + r(`f${k}`) * 7, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  if ((p as any).atmosfer !== false) {
    // bump: gumpalan remasan halus (sisi terang dan sisi teduh berdampingan) dan garis kusut
    for (let k = 0; k < 46; k++) {
      const x = r(`g${k}`) * W, y = r(`h${k}`) * H, j = 40 + r(`i${k}`) * 110;
      for (const [geser, warna] of [[-0.3, '255,255,255,.34'], [0.3, '120,88,40,.085']] as const) {
        const m = g.createRadialGradient(x + j * geser, y + j * geser, 0, x + j * geser, y + j * geser, j);
        m.addColorStop(0, `rgba(${warna})`); m.addColorStop(1, `rgba(${warna.slice(0, warna.lastIndexOf(','))},0)`);
        g.fillStyle = m; g.fillRect(x - j * 1.4, y - j * 1.4, j * 2.8, j * 2.8);
      }
    }
    for (let k = 0; k < 9; k++) {
      const x = k % 2 ? r(`j${k}`) * W * 0.22 : W - r(`j${k}`) * W * 0.22, y = r(`k${k}`) * H, dx = (r(`l${k}`) - 0.5) * 190, dy = (r(`m${k}`) - 0.5) * 120;
      for (const [o, warna] of [[0, 'rgba(120,88,40,.20)'], [2, 'rgba(255,255,255,.75)']] as const) { g.strokeStyle = warna; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x + o, y + o); g.quadraticCurveTo(x + dx / 2 + o, y + dy / 3 + o, x + dx + o, y + dy + o); g.stroke(); }
    }
    for (let k = 0; k < 5200; k++) { g.globalAlpha = 0.16; g.fillStyle = k % 2 ? '#8a6a3a' : '#ffffff'; g.fillRect(r(`n${k}`) * W, r(`o${k}`) * H, 1.4, 1.4); } // butiran
    g.globalAlpha = 1;
    // softbox: cahaya lembut dari kiri atas, teduh ke kanan bawah
    const lampu = g.createLinearGradient(0, 0, W, H);
    lampu.addColorStop(0, 'rgba(255,255,255,.45)'); lampu.addColorStop(0.45, 'rgba(255,255,255,0)'); lampu.addColorStop(1, 'rgba(120,80,30,.2)');
    g.fillStyle = lampu; g.fillRect(0, 0, W, H);
  }
  const tepi = g.createRadialGradient(W / 2, H / 2, W * 0.35, W / 2, H / 2, Math.hypot(W, H) / 2);
  tepi.addColorStop(0, 'rgba(150,110,50,0)'); tepi.addColorStop(1, 'rgba(150,110,50,.22)');
  g.fillStyle = tepi; g.fillRect(0, 0, W, H);
  const lipat = g.createLinearGradient(0, H * 0.5 - 14, 0, H * 0.5 + 14); // bekas lipatan
  lipat.addColorStop(0, 'rgba(120,90,40,0)'); lipat.addColorStop(0.48, 'rgba(120,90,40,.10)'); lipat.addColorStop(0.52, 'rgba(255,255,255,.55)'); lipat.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = lipat; g.fillRect(0, H * 0.5 - 14, W, 28);

  if (no === -2) { // lembar yang sedang dibuka: bersih, teksnya ditempel dari HTML
    g.strokeStyle = 'rgba(168,31,23,.35)'; g.lineWidth = 2; g.strokeRect(22, 22, W - 44, H - 44);
  } else {
    g.textAlign = 'center';
    // bungkus kata; mengembalikan baris berikutnya
    const tulis = (teks: string, y: number, lompat: number, batas: number, x = W / 2) => {
      let baris = '';
      for (const k of teks.split(' ')) {
        const coba = baris ? `${baris} ${k}` : k;
        if (baris && g.measureText(coba).width > W - 160) { if (y < batas) g.fillText(baris, x, y); y += lompat; baris = k; } else baris = coba;
      }
      if (y < batas) g.fillText(baris, x, y, W - 150);
      return y + lompat;
    };
    g.fillStyle = '#6b5230'; g.font = '700 30px "Courier Prime", monospace';
    g.fillText(isi ? `BERKAS No. ${String(no + 1).padStart(2, '0')}` : 'BELUM DIPERIKSA', W / 2, 86);
    g.fillRect(70, 108, W - 140, 3); g.fillRect(70, 115, W - 140, 1);
    let y = 186;
    if (isi) {
      g.fillStyle = '#1c1712'; g.font = '900 56px Fraunces, "Noto Naskh Arabic", serif';
      y = tulis(String(isi.teks ?? isi.label ?? ''), y, 68, H * 0.55) + 14;
      // catatan penyelidik: isi nyata adegan itu, bukan garis pengganti
      const catatan = [isi.sub, ...(Array.isArray(isi.butir) ? isi.butir : []), isi.salah, isi.benar].filter((x) => typeof x === 'string') as string[];
      g.fillStyle = '#2b3a55'; g.font = '500 34px "Libre Franklin", "Noto Naskh Arabic", sans-serif'; g.textAlign = 'left';
      for (const s of catatan.slice(0, 4)) { if (y > H - 250) break; g.fillText('\u2022', 84, y); y = tulis(s, y, 46, H - 190, 118) + 14; }
      g.textAlign = 'center';
    }
    g.fillStyle = 'rgba(70,50,25,.16)'; // garis buku catatan yang masih kosong
    for (let k = 0; y + k * 50 < H - 190; k++) g.fillRect(80, y + k * 50, W - 160, 2);
    if (isi) {
      g.save(); g.translate(W * 0.68, H - 130); g.rotate(-0.14);
      g.strokeStyle = g.fillStyle = 'rgba(168,31,23,.82)'; g.lineWidth = 6; g.strokeRect(-160, -48, 320, 92);
      g.font = '56px "Bebas Neue", sans-serif'; g.fillText('DIPERIKSA', 0, 20); g.restore();
    }
  }
  if (r('kopi') > 0.55) { // bekas cangkir di sudut
    g.strokeStyle = 'rgba(122,78,30,.16)'; g.lineWidth = 7; g.beginPath(); g.arc(W * 0.14, H * 0.9, 62, 0.4, 5.7); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(W * 0.14 + 3, H * 0.9 - 2, 68, 1, 4.4); g.stroke();
  }
  if (benih.startsWith('meja')) { // penjepit kertas kuningan
    g.strokeStyle = '#9a7428'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(W - 92, 4); g.lineTo(W - 92, 92); g.arc(W - 76, 92, 16, Math.PI, 0, true); g.lineTo(W - 60, 30); g.arc(W - 70, 30, 10, 0, Math.PI, true); g.lineTo(W - 80, 78); g.stroke();
  }
  if ((p as any).atmosfer !== false) { // sudut kanan bawah terlipat
    const s = 58;
    g.clearRect(W - s, H - s, s, s);
    g.beginPath(); g.moveTo(W, H - s); g.lineTo(W - s, H); g.lineTo(W - s, H - s); g.closePath();
    g.shadowColor = 'rgba(60,36,8,.4)'; g.shadowBlur = 16; g.shadowOffsetX = -3; g.shadowOffsetY = -3;
    const lipatan = g.createLinearGradient(W - s, H - s, W - s / 2, H - s / 2);
    lipatan.addColorStop(0, '#fffaf0'); lipatan.addColorStop(1, '#d9c49a');
    g.fillStyle = lipatan; g.fill(); g.shadowColor = 'transparent';
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
