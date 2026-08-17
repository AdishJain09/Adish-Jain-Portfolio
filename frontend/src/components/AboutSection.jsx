import React from 'react';

export default function AboutSection() {
  const factPills = [
    { emoji: '🎓', label: 'B.S. in Computer Science & Digital Arts' },
    { emoji: '💼', label: 'Ex-Intern @ Pixar Animation & Epic Games' },
    { emoji: '🎬', label: 'Creator of Ash and Echo Anime Series' },
    { emoji: '📍', label: 'San Francisco, CA / Open to Remote' },
  ];

  return (
    <section id="about" className="section" style={{ position: 'relative' }}>
      <div className="container-custom">
        {/* Section Header */}
        <div
          className="fade-up"
          style={{
            marginBottom: '3rem',
            borderBottom: '1px solid #3A342F',
            paddingBottom: '1.5rem',
          }}
        >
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
            ✦ Background & Story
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
            About Adish
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          {/* Portrait Image */}
          <div
            className="fade-up"
            style={{
              gridColumn: '1 / span 4',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid #3A342F',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
              backgroundColor: '#262220',
            }}
          >
            <img
              src="/adish_portrait.png"
              alt="Adish Jain Portrait"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                objectFit: 'cover',
              }}
            />
          </div>

          {/* Bio Text & Emoji Fact Pills */}
          <div
            className="fade-up"
            style={{
              gridColumn: '5 / span 8',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem',
            }}
          >
            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)',
                lineHeight: 1.7,
                color: '#F3ECE0',
              }}
            >
              I am a software engineer and 3D animator operating at the intersection of high-throughput computer systems and cinematic visual arts. My work spans building distributed real-time web infrastructure, WebGL rendering engines, and directing original 3D animated character films.
            </p>

            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.65,
                color: '#A69C8E',
              }}
            >
              Whether engineering scalable full-stack applications like Ticket Bazar or tweaking custom cel-shaders for 3D anime sequences, I focus on performance, meticulous UI typography, and creating digital experiences that leave a lasting impression.
            </p>

            {/* Row of Fact Pills with Emoji */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.85rem',
                marginTop: '0.5rem',
              }}
            >
              {factPills.map((fact, idx) => (
                <div
                  key={idx}
                  className="pill-chip"
                  style={{
                    padding: '0.65rem 1.1rem',
                    fontSize: '0.875rem',
                    backgroundColor: '#262220',
                    borderColor: '#3A342F',
                    color: '#F3ECE0',
                  }}
                >
                  <span style={{ fontSize: '1rem' }}>{fact.emoji}</span>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about .container-custom > div:last-child > div:first-child {
            grid-column: 1 / -1 !important;
            max-width: 320px;
            margin: 0 auto;
          }
          #about .container-custom > div:last-child > div:last-child {
            grid-column: 1 / -1 !important;
          }
        }
      `}</style>
    </section>
  );
}
