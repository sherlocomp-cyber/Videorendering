import {registerRoot, Composition, Still} from 'remotion';
// Huruf bersih & terbaca di layar HP: tanpa kaligrafi/script/tulisan tangan/mesin tik bertekstur.
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/noto-serif/700.css';
import '@fontsource/noto-serif/800.css';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/roboto-mono/700.css';
import '@fontsource/cairo/500.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';
import p from './proyek.json';
import {PenaStill, Video} from './Video';
import {jadwal} from './jadwal';
import {Thumbnail} from './Thumbnail';
import {UKURAN} from './tema';
import {KertasStill} from './tinta';

const Root = () => {
  const [width, height] = UKURAN[p.format] ?? UKURAN['9:16'];
  const akhir = Math.max(...p.adegan.map((a: any) => a.selesai));
  return (
    <>
      <Composition id="Video" component={Video} fps={p.fps} width={width} height={height}
        durationInFrames={Math.ceil(akhir * p.fps)} />
      {p.adegan.map((a: any, i: number) => (
        <Still key={`k${i}`} id={`Kertas-${i}`} component={KertasStill} width={width} height={height} defaultProps={{i, jenis: String(a.jenis)}} />
      ))}
      {p.adegan.flatMap((a: any, i: number) => ['beku', 'pena'].map((mode) => (
        <Composition key={`${mode}${i}`} id={`${mode === 'beku' ? 'Beku' : 'Pena'}-${i}`} component={PenaStill} fps={p.fps} width={width} height={height}
          durationInFrames={jadwal(i).dur + 1} defaultProps={{i, mode: mode as 'beku' | 'pena'}} />
      )))}
      <Still id="Cover" component={Thumbnail} width={width} height={height} />
      <Still id="Thumb-9x16" component={Thumbnail} width={1080} height={1920} />
      <Still id="Thumb-16x9" component={Thumbnail} width={1280} height={720} />
      <Still id="Thumb-1x1" component={Thumbnail} width={1080} height={1080} />
    </>
  );
};
registerRoot(Root);
