// bantu.mjs - dipanggil render.py. Satu browser Chromium dipakai untuk semua pekerjaan
// (dulu: tiap thumbnail dan tiap potongan membuka browser baru lewat `npx remotion ...`).
//
//   node scripts/bantu.mjs still   <bundle> <rencana.json>   -> render beberapa still PNG/JPEG
//   node scripts/bantu.mjs potong  <bundle> <rencana.json>   -> render potongan video berurutan sampai batas waktu
//
// rencana.json:
//   still : {exe, stills:[{id, keluar, format:'png'|'jpeg', kualitas?}], props?}
//   potong: {exe, fps, crf, preset, konkuren?, jpeg, props, batas (dtk, sisa waktu), potongan:[{no, awal, akhir, keluar}]}
import {readFileSync} from 'node:fs';
import {renameSync, mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const [, , mode, bundle, berkas] = process.argv;
const r = JSON.parse(readFileSync(berkas, 'utf-8'));
const mulai = Date.now();
const browser = await openBrowser('chrome', {browserExecutable: r.exe || null});
const sisa = () => r.batas - (Date.now() - mulai) / 1000;

try {
  if (mode === 'still') {
    for (const s of r.stills) {
      if (r.batas && sisa() < 12) { console.log('JEDA still'); break; }
      const comp = await selectComposition({serveUrl: bundle, id: s.id, puppeteerInstance: browser, inputProps: r.props ?? {}});
      mkdirSync(dirname(s.keluar), {recursive: true});
      await renderStill({
        serveUrl: bundle, composition: comp, output: s.keluar, puppeteerInstance: browser, inputProps: r.props ?? {},
        imageFormat: s.format ?? 'png', ...((s.format ?? 'png') === 'jpeg' ? {jpegQuality: s.kualitas ?? 92} : {}), frame: s.frame ?? 0, overwrite: true,
      });
      console.log(`still ${s.id} ok`);
    }
  } else if (mode === 'potong') {
    const comp = await selectComposition({serveUrl: bundle, id: 'Video', puppeteerInstance: browser, inputProps: r.props});
    let terakhir = 0;
    for (const p of r.potongan) {
      if (sisa() < terakhir * 1.15 + 4) {
        console.log(`JEDA ${p.no}`);
        break;
      }
      const t = Date.now();
      const tmp = p.keluar + '.tmp.mp4';
      await renderMedia({
        serveUrl: bundle, composition: comp, outputLocation: tmp, puppeteerInstance: browser, inputProps: r.props,
        codec: 'h264', crf: r.crf, x264Preset: r.preset, pixelFormat: 'yuv420p', colorSpace: 'bt709',
        muted: true, imageFormat: 'jpeg', jpegQuality: r.jpeg, concurrency: r.konkuren ?? 1,
        frameRange: [p.awal, p.akhir], overwrite: true, logLevel: 'error',
      });
      renameSync(tmp, p.keluar);
      terakhir = (Date.now() - t) / 1000;
      console.log(`OK ${p.no} ${terakhir.toFixed(1)}`);
    }
  }
} finally {
  await browser.close({silent: true});
}
