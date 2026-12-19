// Jadwal adegan terhadap SUARA. Visual sengaja mendahului suara beberapa frame ("dahulu"):
// halaman baru butuh waktu muncul (rembesan tinta, pegas teks), jadi tanpa ini teks baru terbaca
// ±0,5-0,8 detik SESUDAH narator mengucapkannya. Caption tidak ikut didahulukan (mengikuti kata).
import p from './proyek.json';

export const sinemaOn = (p as any).sinema !== false;
const fps = (p as any).fps as number;

// bawaan: sinema 0,33 dtk, non-sinema 0,13 dtk; ubah lewat "dahulu" (detik) di proyek.json; 0 = mati
export const LEAD = Math.max(0, Math.round((((p as any).dahulu ?? (sinemaOn ? 0.33 : 0.13)) as number) * fps));

export const jadwal = (i: number) => {
  const a: any = (p as any).adegan[i];
  const dari0 = Math.round(a.mulai * fps);
  const dur0 = Math.max(1, Math.round(a.selesai * fps) - dari0);
  const lead = i === 0 ? 0 : Math.min(LEAD, dari0, dur0 + 20);
  return {from: dari0 - lead, dur: dur0 + lead, lead, dari0, dur0};
};
