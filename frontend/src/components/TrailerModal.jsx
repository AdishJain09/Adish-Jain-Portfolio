import React from 'react';
import { X, Film, Sparkles, Volume2 } from 'lucide-react';

export default function TrailerModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'rgba(15, 13, 12, 0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '920px',
          backgroundColor: '#1C1917',
          border: '1px solid #3A342F',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 40px rgba(201, 162, 39, 0.2)',
          position: 'relative',
        }}
      >
        {/* Modal Top Header */}
        <div
          style={{
            padding: '1.25rem 1.75rem',
            borderBottom: '1px solid #3A342F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#262220',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Film size={18} style={{ color: '#C9A227' }} />
            <span className="font-display" style={{ fontWeight: 700, color: '#F3ECE0', fontSize: '1rem' }}>
              Ash and Echo — Teaser Trailer (4K Cut)
            </span>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#A69C8E',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Video Player Display Container */}
        <div
          style={{
            position: 'relative',
            aspectRatio: '16/9',
            backgroundColor: '#000',
            overflow: 'hidden',
          }}
        >
          <img
            src="/ash_and_echo_reel.png"
            alt="Trailer Frame"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          {/* Animated Cinematic Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.7) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '2rem',
            }}
          >
            <div
              style={{
                alignSelf: 'flex-start',
                backgroundColor: 'rgba(38, 34, 32, 0.8)',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                fontSize: '0.8125rem',
                color: '#C9A227',
                border: '1px solid rgba(201, 162, 39, 0.4)',
                backdropFilter: 'blur(8px)',
              }}
            >
              ✦ OFFICIAL CONCEPT TRAILER
            </div>

            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'rgba(201, 162, 39, 0.2)',
                  border: '1px solid #C9A227',
                  borderRadius: '9999px',
                  color: '#F3ECE0',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 0 20px rgba(201, 162, 39, 0.4)',
                }}
              >
                <Volume2 size={18} style={{ color: '#C9A227' }} />
                <span>Stereo Surround Audio Active • 1080p Web Stream</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#A69C8E', fontSize: '0.8125rem' }}>
              <span>Directed by Adish Jain</span>
              <span>Soundtrack: 'Post-Dust Memories'</span>
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div
          style={{
            padding: '1.25rem 1.75rem',
            backgroundColor: '#262220',
            borderTop: '1px solid #3A342F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: '0.875rem', color: '#A69C8E' }}>
            Production Stage: Animation Layout & Composite R&D
          </span>
          <button onClick={onClose} className="pill-btn pill-btn-solid" style={{ padding: '0.5rem 1.5rem', fontSize: '0.875rem' }}>
            Close Reel
          </button>
        </div>
      </div>
    </div>
  );
}
