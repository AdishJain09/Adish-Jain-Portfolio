import React from 'react';
import { Cpu, Terminal, Palette, Box } from 'lucide-react';

export default function SkillsSection() {
  const skillCategories = [
    {
      category: 'Software & Systems',
      icon: <Terminal size={18} style={{ color: '#C9A227' }} />,
      skills: ['React', 'TypeScript', 'Node.js', 'Python', 'C++', 'Rust', 'PostgreSQL', 'Redis', 'WebSockets', 'Docker'],
    },
    {
      category: 'Graphics & WebGL',
      icon: <Cpu size={18} style={{ color: '#C9A227' }} />,
      skills: ['WebGL 2.0', 'Three.js', 'GLSL / HLSL', 'WebGPU', 'Canvas API', 'GPU Shaders', 'Raymarching'],
    },
    {
      category: '3D Animation & Film',
      icon: <Box size={18} style={{ color: '#C9A227' }} />,
      skills: ['Blender 4.2', 'Autodesk Maya', 'Unreal Engine 5', 'Character Rigging', 'Geometry Nodes', 'Cel Shading', 'Substance Painter'],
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
            Skills & Stack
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
