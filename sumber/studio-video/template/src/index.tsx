import {registerRoot, Composition, Still} from 'remotion';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/cairo/500.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/playfair-display/800.css';
import '@fontsource/playfair-display/700-italic.css';
import p from './proyek.json';

// Playfair memakai angka gaya lama ("01" terbaca "o1"); paksa angka standar agar jelas dibaca
if (typeof document !== 'undefined') document.documentElement.style.fontVariantNumeric = 'lining-nums';

import {Video} from './Video';
import {Thumbnail} from './Thumbnail';
import {UKURAN} from './tema';
import {GayaMode} from './gayaMode';
import {papanAktif} from './papan';

// gaya papan sudah membawa warna mode pada pitanya; ornamen tepi hanya untuk gaya lama
const Ornamen = () => (papanAktif(p) ? null : <GayaMode />);
const VideoBergaya = () => <><Video /><Ornamen /></>;
const SampulBergaya = () => <><Thumbnail /><Ornamen /></>;

const Root = () => {
  const [width, height] = UKURAN[p.format] ?? UKURAN['9:16'];
  const akhir = Math.max(...p.adegan.map((a: any) => a.selesai));
  return (
    <>
      <Composition id="Video" component={VideoBergaya} fps={p.fps} width={width} height={height}
        durationInFrames={Math.ceil(akhir * p.fps)} />
      <Still id="Cover" component={SampulBergaya} width={width} height={height} />
      <Still id="Thumb-9x16" component={SampulBergaya} width={1080} height={1920} />
      <Still id="Thumb-16x9" component={SampulBergaya} width={1280} height={720} />
      <Still id="Thumb-1x1" component={SampulBergaya} width={1080} height={1080} />
    </>
  );
};
registerRoot(Root);
