import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const alt = `${siteConfig.name} | Global Brand Protection & IP Enforcement`;
export const contentType = 'image/png';
export const runtime = 'edge';
export const size = {
  height: 630,
  width: 1200,
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: 'stretch',
          background:
            'radial-gradient(circle at 20% 20%, rgba(56,189,248,0.22), transparent 26%), radial-gradient(circle at 82% 24%, rgba(99,102,241,0.18), transparent 22%), linear-gradient(135deg, #081228 0%, #0d1d3b 48%, #111c39 100%)',
          color: 'white',
          display: 'flex',
          fontFamily: 'Arial, sans-serif',
          height: '100%',
          padding: '56px',
          position: 'relative',
          width: '100%',
        }}
      >
        <div
          style={{
            border: '1px solid rgba(125,211,252,0.16)',
            borderRadius: '40px',
            display: 'flex',
            flex: 1,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0))',
              inset: 0,
              position: 'absolute',
            }}
          />

          <div
            style={{
              display: 'flex',
              flex: 1,
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '56px',
              position: 'relative',
            }}
          >
            <div
              style={{
                alignItems: 'center',
                display: 'flex',
                gap: '14px',
              }}
            >
              <div
                style={{
                  background: 'rgba(56,189,248,0.92)',
                  borderRadius: '999px',
                  boxShadow: '0 0 0 12px rgba(56,189,248,0.12)',
                  height: '14px',
                  width: '14px',
                }}
              />
              <div
                style={{
                  color: 'rgba(207,250,254,0.86)',
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                }}
              >
                Enterprise Brand Protection
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                maxWidth: '760px',
              }}
            >
              <div
                style={{
                  fontSize: 76,
                  fontWeight: 800,
                  letterSpacing: '-0.05em',
                  lineHeight: 1.02,
                }}
              >
                {siteConfig.name}
              </div>
              <div
                style={{
                  color: 'rgba(241,245,249,0.92)',
                  fontSize: 42,
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.15,
                }}
              >
                Global brand protection and IP enforcement for rights holders.
              </div>
            </div>

            <div
              style={{
                alignItems: 'center',
                display: 'flex',
                gap: '18px',
              }}
            >
              {['Trademarks', 'Counterfeit', 'Impersonation', 'Copyright'].map(
                (item) => (
                  <div
                    key={item}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '999px',
                      color: 'rgba(226,232,240,0.88)',
                      display: 'flex',
                      fontSize: 24,
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      padding: '14px 22px',
                      textTransform: 'uppercase',
                    }}
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
