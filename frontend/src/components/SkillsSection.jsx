import React from 'react';
import { Cpu, Terminal, Brain, Palette } from 'lucide-react';

export default function SkillsSection() {
  const skillCategories = [
    {
      category: 'Web & Full-Stack Systems',
      icon: <Terminal size={18} style={{ color: '#C9A227' }} />,
      skills: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'JWT Auth', 'Razorpay Webhooks', 'node-cron', 'JavaScript', 'C++', 'C', 'Java', 'SQL'],
    },
    {
      category: 'AI / ML & Computer Vision',
      icon: <Brain size={18} style={{ color: '#C9A227' }} />,
      skills: ['Python', 'Transformers (BERT)', 'SpaCy NLP', 'YOLO', 'OpenCV Vision', 'TensorFlow', 'Scikit-learn', 'NLTK', 'Pandas', 'NumPy', 'Flask API'],
    },
    {
      category: 'Data Analytics & Creative Tech',
      icon: <Palette size={18} style={{ color: '#C9A227' }} />,
      skills: ['Power BI', 'EDA & Analytics', 'Blender 4.2', 'Maya', 'Unreal Engine 5', 'Character Rigging', 'Git', 'Agile Workflows'],
    },
  ];

  return (
    <section id="skills" className="section" style={{ position: 'relative' }}>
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
            ✦ Technical Toolkit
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
            Skills & Expertise
          </h2>
        </div>

        {/* Categories Grid */}
        <div
          data-stagger-parent
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="fade-up"
              style={{
                backgroundColor: '#262220',
                border: '1px solid #3A342F',
                borderRadius: '20px',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                transition: 'border-color 0.3s ease, transform 0.3s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                {cat.icon}
                <h3
                  className="font-display"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#F3ECE0',
                  }}
                >
                  {cat.category}
                </h3>
              </div>

              {/* Skills Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="pill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
