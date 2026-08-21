import React from 'react';

export default function AboutSection() {
  const factPills = [
    { emoji: '🎓', label: 'B.Tech in CSE (Data Science & AI/ML) @ TMU (CGPA 7.75)' },
    { emoji: '💼', label: 'Ex-AI/ML Intern @ Infosys & Web Dev @ Oasis Infobyte' },
    { emoji: '📜', label: 'Oracle AI Foundation & NPTEL Safe AI Certified (2025)' },
    { emoji: '🎬', label: 'Creator of Ash & Echo 3D Anime Series' },
    { emoji: '📍', label: 'India / Open to Global Remote & Onsite Roles' },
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
              gap: '1.5rem',
            }}
          >
            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)',
                lineHeight: 1.7,
                color: '#F3ECE0',
              }}
            >
              I am a Full-Stack Developer and AI/ML Engineer pursuing my B.Tech in Computer Science & Engineering (Data Science & AI/ML) at Teerthanker Mahaveer University (CGPA 7.75). I specialize in bridging high-performance MERN stack web architectures with applied machine learning (NLP, computer vision) and creative 3D animation.
            </p>

            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.65,
                color: '#A69C8E',
              }}
            >
              Having engineered custom Named Entity Recognition models at <strong>Infosys</strong> and full-stack transaction platforms at <strong>Oasis Infobyte</strong>, I own problems end-to-end — from database schema design and authentication to model fine-tuning (BERT, SpaCy, YOLO) and cloud deployment.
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
