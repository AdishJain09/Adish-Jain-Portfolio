import React from 'react';
import { Award, ShieldCheck, Trophy, Sparkles } from 'lucide-react';

export default function AboutSection() {
  const factPills = [
    { emoji: '🎓', label: 'B.Tech CSE (AI/ML) @ TMU (CGPA 7.75)' },
    { emoji: '🚀', label: 'ISRO Certification (Remote Sensing & Satellite Data)' },
    { emoji: '📜', label: 'Oracle AI Foundation Certification' },
    { emoji: '🏆', label: 'Rank < 5000 in Build India Hackathon' },
    { emoji: '💼', label: 'Ex-AI/ML Intern @ Infosys & Web Dev @ Oasis Infobyte' },
  ];

  const achievements = [
    {
      title: 'ISRO Certification',
      subtitle: 'Indian Space Research Organisation',
      description: 'Certified in Space Science, Remote Sensing, and Satellite Data Systems processing.',
      icon: <Sparkles size={20} style={{ color: '#C9A227' }} />,
    },
    {
      title: 'Oracle AI Foundation Certification',
      subtitle: 'Oracle Cloud Infrastructure',
      description: 'Certified in fundamental concepts of AI, Machine Learning models, and OCI Services.',
      icon: <ShieldCheck size={20} style={{ color: '#C9A227' }} />,
    },
    {
      title: 'Build India Hackathon — Top 5000 Rank',
      subtitle: 'National Tech Competition',
      description: 'Secured a national rank under 5000 out of over 100,000+ developer participants nationwide.',
      icon: <Trophy size={20} style={{ color: '#C9A227' }} />,
    },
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
            ✦ Background & Achievements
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

        {/* Profile Bio & Fact Pills */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2.5rem',
            alignItems: 'center',
            marginBottom: '4rem',
          }}
        >
          {/* User Uploaded Portrait Image */}
          <div
            className="fade-up"
            style={{
              gridColumn: '1 / span 4',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid #3A342F',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 20px rgba(201, 162, 39, 0.15)',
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
              I am a Full-Stack Developer and AI/ML Engineer pursuing my B.Tech in Computer Science & Engineering (Data Science & AI/ML) at Teerthanker Mahaveer University (CGPA 7.75). I specialize in engineering production MERN web applications, applied NLP/computer vision pipelines, and 3D visual storytelling.
            </p>

            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.65,
                color: '#A69C8E',
              }}
            >
              Having engineered custom Named Entity Recognition models at <strong>Infosys</strong> and full-stack transaction platforms at <strong>Oasis Infobyte</strong>, I own problems end-to-end — from backend architecture and Razorpay checkout webhooks to model fine-tuning (BERT, SpaCy, YOLO) and cloud deployment.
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

        {/* Key Achievements Grid */}
        <div className="fade-up" style={{ marginTop: '2rem' }}>
          <div
            style={{
              fontSize: '0.8125rem',
              color: '#C9A227',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              marginBottom: '1.25rem',
              fontFamily: 'Space Grotesk, sans-serif',
            }}
          >
            ✦ Key Achievements & Certifications
          </div>

          <div
            data-stagger-parent
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="fade-up"
                style={{
                  backgroundColor: '#262220',
                  border: '1px solid #3A342F',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      padding: '0.5rem',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(201, 162, 39, 0.12)',
                      border: '1px solid rgba(201, 162, 39, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3
                      className="font-display"
                      style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F3ECE0' }}
                    >
                      {item.title}
                    </h3>
                    <span style={{ fontSize: '0.78125rem', color: '#C9A227', fontWeight: 600 }}>
                      {item.subtitle}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: '0.875rem', color: '#A69C8E', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about .container-custom > div:nth-child(2) > div:first-child {
            grid-column: 1 / -1 !important;
            max-width: 320px;
            margin: 0 auto;
          }
          #about .container-custom > div:nth-child(2) > div:last-child {
            grid-column: 1 / -1 !important;
          }
        }
      `}</style>
    </section>
  );
}
