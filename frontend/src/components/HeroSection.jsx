import React from 'react';
import { ArrowDownRight, User, Sparkles } from 'lucide-react';
import HeroCharacterVideo from './HeroCharacterVideo';

export default function HeroSection({ activeMode, setActiveMode }) {
  const isWork = activeMode === 'work';

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Full-width Background Character Video */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
        }}
      >
        <HeroCharacterVideo />
      </div>

      {/* Main Content Container (Left 2/3 Dark Overlay Area) */}
      <div
        className="container-custom"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            gridColumn: '1 / span 6',
            maxWidth: '480px',
            marginTop: '5rem',
            padding: '1.5rem 1.65rem',
            borderRadius: '20px',
            backgroundColor: 'rgba(28, 25, 23, 0.45)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '1px solid rgba(243, 236, 224, 0.1)',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          }}
        >
          {/* Status Chip */}
          <div
            className="fade-up"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.8rem',
              backgroundColor: 'rgba(38, 34, 32, 0.9)',
              border: '1px solid #3A342F',
              borderRadius: '9999px',
              fontSize: '0.78125rem',
              color: '#A69C8E',
              marginBottom: '1rem',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#C9A227',
                boxShadow: '0 0 10px #C9A227',
                display: 'inline-block',
              }}
            />
            <span>Available for select projects & consulting</span>
          </div>

          {/* Name Headline */}
          <h1
            className="font-display fade-up"
            style={{
              fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#F3ECE0',
              marginBottom: '0.65rem',
              textShadow: '0 4px 20px rgba(0,0,0,0.8)',
            }}
          >
            Adish Jain.
          </h1>

          {/* Dynamic Role Subtitle (Swaps with nav toggle) */}
          <div
            className="fade-up"
            style={{
              fontSize: 'clamp(1.05rem, 2vw, 1.45rem)',
              fontWeight: 600,
              color: '#C9A227',
              marginBottom: '0.85rem',
              minHeight: '2.2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              transition: 'all 0.3s ease',
              textShadow: '0 2px 12px rgba(0,0,0,0.8)',
            }}
          >
            <Sparkles size={20} style={{ color: '#C9A227', flexShrink: 0 }} />
            <span>
              {isWork
                ? 'Full-Stack Developer & AI/ML Engineer'
                : '3D Animator & Visual Storyteller'}
            </span>
          </div>

          {/* One-Line Bio */}
          <p
            className="fade-up"
            style={{
              fontSize: 'clamp(0.875rem, 1.1vw, 1rem)',
              lineHeight: 1.55,
              color: '#F3ECE0',
              maxWidth: '440px',
              marginBottom: '1.5rem',
              textShadow: '0 2px 10px rgba(0,0,0,0.8)',
            }}
          >
            {isWork
              ? 'Engineering scalable MERN web applications, custom NLP transformer models (BERT, SpaCy), and real-time computer vision systems.'
              : 'Directing original 3D animated films, character rigging, and cinematic film-strip visual storytelling.'}
          </p>

          {/* Dual Pill CTA Buttons */}
          <div
            className="fade-up"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              flexWrap: 'wrap',
            }}
          >
            <a
              href={isWork ? '#work' : '#reel'}
              className="pill-btn pill-btn-solid"
              style={{
                fontSize: '0.95rem',
                padding: '0.75rem 1.8rem',
              }}
            >
              <span>View my work</span>
              <ArrowDownRight size={18} />
            </a>

            <a
              href="#about"
              className="pill-btn pill-btn-outline"
              style={{
                fontSize: '0.95rem',
                padding: '0.75rem 1.8rem',
              }}
            >
              <User size={16} />
              <span>About me</span>
            </a>
          </div>
        </div>
      </div>

      {/* Responsive Overlay adjustment for mobile screens */}
      <style>{`
        @media (max-width: 900px) {
          #hero {
            padding-top: 100px;
          }
          #hero > div:first-child {
            width: 100% !important;
            opacity: 0.35;
          }
          #hero .container-custom > div {
            grid-column: 1 / -1 !important;
          }
        }
      `}</style>
    </section>
  );
}
