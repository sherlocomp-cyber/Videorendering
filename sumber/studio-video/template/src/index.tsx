import {registerRoot, Composition, Still} from 'remotion';
import '@fontsource/libre-franklin/500.css';
import '@fontsource/libre-franklin/800.css';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/cairo/500.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';
import '@fontsource/noto-naskh-arabic/500.css';
import '@fontsource/noto-naskh-arabic/700.css';
import '@fontsource/fraunces/700.css';
import '@fontsource/fraunces/900.css';
import '@fontsource/fraunces/700-italic.css';
import '@fontsource/courier-prime/700.css';
import p from './proyek.json';

// angka sejajar, baris judul seimbang (tidak menyisakan satu kata), kerning dan ligatur aktif
if (typeof document !== 'undefined') Object.assign(document.documentElement.style, {fontVariantNumeric: 'lining-nums', textWrap: 'balance', textRendering: 'optimizeLegibility'});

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
