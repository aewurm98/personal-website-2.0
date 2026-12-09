import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

interface OgCardProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tags?: string[];
}

/**
 * Shared Open Graph card renderer (flexbox only; ImageResponse has no grid support).
 */
export function renderOgCard({ eyebrow, title, subtitle, tags = [] }: OgCardProps) {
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
          background: '#f9fafb',
          borderTop: '12px solid #2563eb',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 28, color: '#2563eb', fontWeight: 700, marginBottom: 24 }}>
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: title.length > 48 ? 56 : 72,
              color: '#111827',
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: 32, color: '#374151', marginTop: 24, lineHeight: 1.35, maxWidth: 1000 }}>
              {subtitle}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', maxWidth: 820 }}>
            {tags.slice(0, 5).map((tag) => (
              <div
                key={tag}
                style={{
                  fontSize: 22,
                  color: '#111827',
                  background: 'white',
                  border: '2px solid #d1d5db',
                  borderRadius: 9999,
                  padding: '6px 18px',
                  marginRight: 12,
                  marginTop: 12,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 28, color: '#111827', fontWeight: 700 }}>alexwurm.com</div>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
