import { ImageResponse } from 'next/og';

export const alt = 'Harald Barske – Chef de projet IT et Business Analyst, Genève';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: 'linear-gradient(180deg, #050816 0%, #0B1030 60%, #121C4A 100%)',
          color: '#F4F8FF',
        }}
      >
        <div style={{ display: 'flex', fontSize: 24, letterSpacing: 6, color: '#9CC3FF' }}>BRIEFING DE MISSION</div>
        <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, marginTop: 24 }}>Harald Barske</div>
        <div style={{ display: 'flex', fontSize: 40, marginTop: 16, color: '#8FBCFF' }}>
          Du besoin métier à la solution livrée.
        </div>
        <div style={{ display: 'flex', fontSize: 28, marginTop: 40, color: '#C9D6EC' }}>
          Chef de projet IT · Business Analyst · Genève
        </div>
      </div>
    ),
    size,
  );
}
