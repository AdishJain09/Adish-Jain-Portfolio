import React, { useState } from 'react';
import { Play, Film, Sparkles, Clapperboard, Layers, Eye } from 'lucide-react';

export default function TheReel({ onOpenTrailer, setHoverPreview }) {
  const [activeTab, setActiveTab] = useState('story');

  const reelData = {
    title: 'Ash and Echo',
    subtitle: 'Original 3D Anime Series in Production',
    season: 'Season 01 — 8 Episodes',
    logline:
      'In a cyber-fractured post-dust city, a rogue memory technician and a phantom echo synth navigate memories of a forgotten sun.',
    image: '/ash_and_echo_reel.png',
  };

  return (
    <section id="reel" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container-custom">
        {/* Section Header */}
        <div
          className="fade-up"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '3rem',
            borderBottom: '1px solid #3A342F',
            paddingBottom: '1.5rem',
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.8125rem',
                color: '#C9A227',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                marginBottom: '0.5rem',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              ✦ Featured Animation Project
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                color: '#F3ECE0',
                letterSpacing: '-0.02em',
              }}
            >
              The Reel — Ash & Echo
            </h2>
          </div>

          <div className="pill-chip" style={{ color: '#C9A227', borderColor: 'rgba(201, 162, 39, 0.4)' }}>
            <Film size={14} />
            <span>3D Anime Series</span>
          </div>
        </div>

        {/* Film Strip Outer Container with Sprocket Holes */}
        <div
          className="film-strip-container fade-up"
          onMouseEnter={() =>
            setHoverPreview({
              image: reelData.image,
              title: reelData.title,
              tag: reelData.subtitle,
            })
          }
          onMouseLeave={() => setHoverPreview(null)}
        >
          {/* Top Sprocket Hole Rail */}
          <div className="sprocket-rail sprocket-rail-top">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="sprocket-hole" />
            ))}
          </div>

          {/* Main Reel Banner & Interactive Showcase */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '0',
              padding: '3rem 1.5rem',
              position: 'relative',
              zIndex: 5,
            }}
          >
            {/* Visual Media Showcase with Play Overlay */}
            <div
              style={{
                gridColumn: '1 / span 7',
                position: 'relative',
                minHeight: '380px',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #3A342F',
                boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
              }}
            >
              <img
                src={reelData.image}
                alt="Ash and Echo Anime Reel"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.5s ease',
                }}
              />

              {/* Dark Gradient Overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(21, 19, 18, 0.1) 0%, rgba(21, 19, 18, 0.85) 100%)',
                }}
              />

              {/* Play Reel Button Overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem',
                }}
              >
                <button
                  onClick={onOpenTrailer}
                  className="pill-btn pill-btn-solid"
                  style={{
                    padding: '1rem 2.2rem',
                    fontSize: '1rem',
                    boxShadow: '0 10px 30px rgba(201, 162, 39, 0.5)',
                  }}
                >
                  <Play size={20} style={{ fill: '#1C1917' }} />
                  <span>Watch Teaser Trailer (1:45)</span>
                </button>
                <span
                  style={{
                    fontSize: '0.8125rem',
                    color: '#F3ECE0',
                    textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                  }}
                >
                  Click to launch interactive cinematic viewer
                </span>
              </div>
            </div>

            {/* Production Details & Breakdown */}
            <div
              style={{
                gridColumn: '8 / span 5',
                padding: '1rem 0 1rem 2.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.8125rem',
                  color: '#C9A227',
                  fontWeight: 600,
                  marginBottom: '0.75rem',
                }}
              >
                <Clapperboard size={16} />
                <span>{reelData.season}</span>
              </div>

              <h3
                className="font-display"
                style={{
                  fontSize: '2.25rem',
                  fontWeight: 700,
                  color: '#F3ECE0',
                  marginBottom: '1rem',
                  lineHeight: 1.15,
                }}
              >
                {reelData.title}
              </h3>

              <p
                style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#A69C8E',
                  marginBottom: '1.75rem',
                }}
              >
                {reelData.logline}
              </p>

              {/* R&D Tabs */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  {['story', 'rigging', 'lighting'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      style={{
                        padding: '0.35rem 0.85rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        backgroundColor: activeTab === tab ? '#C9A227' : '#262220',
                        color: activeTab === tab ? '#1C1917' : '#A69C8E',
                        border: '1px solid',
                        borderColor: activeTab === tab ? '#C9A227' : '#3A342F',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    backgroundColor: '#262220',
                    border: '1px solid #3A342F',
                    borderRadius: '12px',
                    padding: '1rem',
                    fontSize: '0.875rem',
                    color: '#F3ECE0',
                    lineHeight: 1.5,
                  }}
                >
                  {activeTab === 'story' && (
                    <span>
                      ✦ <strong>Narrative Arc</strong>: Explores artificial memory ownership and human connection in a futuristic cell-shaded universe.
                    </span>
                  )}
                  {activeTab === 'rigging' && (
                    <span>
                      ✦ <strong>Blender Rigging R&D</strong>: Custom facial shape-key drivers and real-time hair dynamics using procedural geometry nodes.
                    </span>
                  )}
                  {activeTab === 'lighting' && (
                    <span>
                      ✦ <strong>Stylized Shading</strong>: Custom Unreal Engine 5 HLSL cel shaders with warm golden-hour light mapping.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Sprocket Hole Rail */}
          <div className="sprocket-rail sprocket-rail-bottom">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="sprocket-hole" />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .film-strip-container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
            padding: 2.5rem 1rem !important;
          }
          .film-strip-container > div:nth-child(2) > div:first-child {
            grid-column: 1 / -1 !important;
            min-height: 260px !important;
          }
          .film-strip-container > div:nth-child(2) > div:last-child {
            grid-column: 1 / -1 !important;
            padding: 1.5rem 0 0 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
