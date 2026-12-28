// Tekstur kertas asli: serat, bercak umur, tepi tak rata, lipatan. Lembar yang sudah diperiksa
// menyimpan judulnya dalam tinta dan cap, sehingga papan bercerita sejauh mana kasus berjalan.
import * as THREE from 'three';
import {random} from 'remotion';

export const lembarKertas = (benih: string, asp: number, isi: any, no: number) => {
  const W = 768, H = Math.round(W * asp);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  const r = (k: string) => random(`${benih}${k}`);
  // tepi sedikit bergerigi
  g.beginPath();
  const sisi: [number, number, number, number][] = [[3, 3, W - 3, 3], [W - 3, 3, W - 3, H - 3], [W - 3, H - 3, 3, H - 3], [3, H - 3, 3, 3]];
  sisi.forEach(([x1, y1, x2, y2], s) => { for (let k = 0; k <= 40; k++) g.lineTo(x1 + ((x2 - x1) * k) / 40 + (r(`x${s}${k}`) - 0.5) * 4, y1 + ((y2 - y1) * k) / 40 + (r(`y${s}${k}`) - 0.5) * 4); });
  g.closePath(); g.clip();
  g.fillStyle = '#f8f2e2'; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 2200; k++) { // serat
    const x = r(`a${k}`) * W, y = r(`b${k}`) * H, s = r(`c${k}`) * 6.3;
    g.strokeStyle = k % 3 ? '#b59d6e' : '#fffdf5'; g.globalAlpha = 0.18; g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(s) * 9, y + Math.sin(s) * 9); g.stroke();
  }
  for (let k = 0; k < 14; k++) { // bercak umur
    g.globalAlpha = 0.1; g.fillStyle = '#9c7436';
    g.beginPath(); g.arc(r(`d${k}`) * W, r(`e${k}`) * H, 2 + r(`f${k}`) * 7, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  const tepi = g.createRadialGradient(W / 2, H / 2, W * 0.35, W / 2, H / 2, Math.hypot(W, H) / 2);
  tepi.addColorStop(0, 'rgba(150,110,50,0)'); tepi.addColorStop(1, 'rgba(150,110,50,.22)');
  g.fillStyle = tepi; g.fillRect(0, 0, W, H);
  const lipat = g.createLinearGradient(0, H * 0.5 - 14, 0, H * 0.5 + 14); // bekas lipatan
  lipat.addColorStop(0, 'rgba(120,90,40,0)'); lipat.addColorStop(0.48, 'rgba(120,90,40,.10)'); lipat.addColorStop(0.52, 'rgba(255,255,255,.55)'); lipat.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = lipat; g.fillRect(0, H * 0.5 - 14, W, 28);

  if (no === -2) { // lembar yang sedang dibuka: bersih, teksnya ditempel dari HTML
    g.strokeStyle = 'rgba(168,31,23,.35)'; g.lineWidth = 2; g.strokeRect(22, 22, W - 44, H - 44);
  } else {
    g.textAlign = 'center'; g.direction = 'inherit';
    g.fillStyle = '#5a431f'; g.font = '600 34px "Bebas Neue", Cairo, sans-serif';
    g.fillText(isi ? `BERKAS ${String(no + 1).padStart(2, '0')}` : 'BELUM DIPERIKSA', W / 2, 90);
    g.fillRect(70, 112, W - 140, 3);
    let y = 190;
    if (isi) {
      g.fillStyle = '#1c1712'; g.font = '800 58px "Playfair Display", Cairo, serif';
      let baris = '';
      const kata = String(isi.teks ?? isi.label ?? '').split(' ');
      for (const k of kata) {
        const coba = baris ? `${baris} ${k}` : k;
        if (baris && g.measureText(coba).width > W - 150) { g.fillText(baris, W / 2, y); y += 70; baris = k; } else baris = coba;
        if (y > H * 0.5) break;
      }
      g.fillText(baris, W / 2, y, W - 120); y += 80;
    }
    g.fillStyle = 'rgba(70,50,25,.3)'; // baris catatan
    for (let k = 0; y + k * 44 < H - 190; k++) g.fillRect(80, y + k * 44, (W - 160) * (0.55 + r(`g${k}`) * 0.45), 9);
    if (isi) {
      g.save(); g.translate(W * 0.68, H - 130); g.rotate(-0.14);
      g.strokeStyle = g.fillStyle = 'rgba(168,31,23,.82)'; g.lineWidth = 6; g.strokeRect(-160, -48, 320, 92);
      g.font = '56px "Bebas Neue", sans-serif'; g.fillText('DIPERIKSA', 0, 20); g.restore();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
