import React, { useEffect, useState } from 'react';

export default function CursorPreview({ previewData }) {
  const [coords, setCoords] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const isVisible = !!previewData && !!previewData.image;

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        transform: `translate3d(${coords.x + 20}px, ${coords.y + 20}px, 0)`,
        pointerEvents: 'none',
        zIndex: 900,
        transition: 'opacity 200ms cubic-bezier(0.16, 1, 0.3, 1), transform 120ms ease-out',
        opacity: isVisible ? 1 : 0,
      }}
    >
      {previewData && (
        <div
          style={{
            width: '240px',
            backgroundColor: '#262220',
            border: '1px solid #3A342F',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 20px rgba(201, 162, 39, 0.15)',
            padding: '6px',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '135px',
              borderRadius: '12px',
              overflow: 'hidden',
              backgroundColor: '#1C1917',
            }}
          >
            <img
              src={previewData.image}
              alt={previewData.title || 'Preview'}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
          <div style={{ padding: '0.5rem 0.4rem 0.2rem 0.4rem' }}>
            <div
              style={{
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: '#F3ECE0',
                fontFamily: 'Space Grotesk, sans-serif',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {previewData.title}
            </div>
            <div
              style={{
                fontSize: '0.75rem',
                color: '#C9A227',
                marginTop: '2px',
              }}
            >
              {previewData.tag}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
