import { ImageResponse } from 'next/og';

export const alt = 'WebCom Engineering Studio — Software and network infrastructure, engineered together.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Generated at build time and cached, so social cards cost nothing at request time.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #090d16 0%, #0d1a2b 58%, #0f2b3a 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -180,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'linear-gradient(140deg, #00f2fe, #4facfe)',
            opacity: 0.16,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -260,
            left: -160,
            width: 560,
            height: 560,
            borderRadius: '50%',
            background: 'linear-gradient(160deg, #4facfe, #00f2fe)',
            opacity: 0.1,
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #00f2fe, #4facfe)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#061019',
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            W
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 2 }}>WEBCOM</div>
            <div style={{ fontSize: 15, letterSpacing: 4, color: '#94a3b8' }}>
              ENGINEERING STUDIO
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 940,
            }}
          >
            Software & network infrastructure, engineered together.
          </div>
          <div style={{ fontSize: 26, color: '#94a3b8', maxWidth: 900 }}>
            Custom platforms · Logistics systems · ISP automation · Cloud engineering
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 22,
            color: '#cbd5e1',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#00f2fe' }} />
            Building systems that stay reliable in production
          </div>
          <div style={{ color: '#7dd3fc' }}>webcom.website</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
