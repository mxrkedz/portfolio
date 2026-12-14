import { ImageResponse } from 'next/og';

export const alt = 'John Mark Pabelico, full stack web developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 96,
          background: '#121212',
          color: '#fafafa',
        }}
      >
        <div style={{ fontSize: 80 }}>John Mark Pabelico</div>
        <div
          style={{
            width: 240,
            height: 12,
            margin: '32px 0',
            background: 'linear-gradient(to right, #22d3ee, #34d399)',
          }}
        />
        <div style={{ fontSize: 40, color: '#a1a1aa' }}>
          Full Stack Web Developer
        </div>
      </div>
    ),
    size
  );
}
