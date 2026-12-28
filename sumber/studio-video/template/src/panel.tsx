// Bingkai TEKS (bukan bingkai video): hanya membungkus tulisan, tidak pernah ilustrasi atau layar.
import React from 'react';

export const PANEL = ['arsip', 'koran', 'rahasia', 'plakat'] as const;
const dasar: React.CSSProperties = {position: 'relative', width: '100%', boxSizing: 'border-box', padding: '44px 40px 36px'};
const GAYA: Record<string, React.CSSProperties> = {
  arsip: {background: 'linear-gradient(160deg, #fbf5e6, #ecdcb6)', borderTop: '18px solid #c99a3b', boxShadow: '8px 14px 0 rgba(91,58,28,.55), 14px 30px 34px rgba(45,28,8,.35)', rotate: '-0.8deg'},
  koran: {background: '#f4ecd8', borderTop: '10px double #1c1712', borderBottom: '10px double #1c1712', boxShadow: '10px 22px 28px rgba(45,28,8,.35)', rotate: '0.7deg'},
  rahasia: {background: '#efe0bb', border: '5px dashed #a81f17', boxShadow: '8px 14px 0 rgba(28,23,18,.35), 14px 30px 34px rgba(45,28,8,.3)', rotate: '-1deg'},
  plakat: {background: 'linear-gradient(180deg, #fff8e6, #f0dfb4)', borderRadius: 14, boxShadow: 'inset 0 0 0 6px #c99a3b, inset 0 0 0 12px #fff8e6, inset 0 0 0 14px #8d6420, 0 26px 34px rgba(45,28,8,.4)'},
};

export const PanelTeks: React.FC<{jenis?: string; children: React.ReactNode}> = ({jenis, children}) => {
  if (!jenis || !GAYA[jenis]) return <>{children}</>;
  return (
    <div style={{...dasar, ...GAYA[jenis]}}>
      {jenis === 'rahasia' ? <div style={{position: 'absolute', right: 22, top: -28, fontFamily: '"Bebas Neue", Cairo, sans-serif', fontSize: 40, letterSpacing: 6, color: '#f7f0df', background: '#a81f17', padding: '6px 20px 2px', rotate: '3deg'}}>RAHASIA</div> : null}
      {children}
    </div>
  );
};
