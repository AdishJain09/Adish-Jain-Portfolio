import React from 'react';
import { ArrowUpRight, Code, Layers, Zap, Cpu } from 'lucide-react';

export const CASE_STUDIES = [
  {
    id: 'quantum-flow',
    title: 'Quantum Flow Engine',
    tag: 'WebGL & Graphics',
    year: '2025',
    result: 'Achieved 40% rendering throughput boost for WebGL scene graphs',
    image: '/quantum_flow.png',
    tech: ['WebGL 2.0', 'Three.js', 'GLSL Shaders', 'TypeScript'],
    description:
      'A high-performance node-based 3D scene engine built for browser-native real-time rendering. Features custom deferred shading pipeline, compute shader particle physics, and dynamic memory pooling.',
    impact: 'Integrated into 3 production web apps serving over 200,000 active monthly renders.',
  },
  {
    id: 'hyperion-suite',
    title: 'Hyperion AI Pipeline',
    tag: 'AI & Animation',
    year: '2025',
    result: 'Automated 60% of secondary character keyframing across 12+ short films',
    image: '/hyperion.png',
    tech: ['Python', 'PyTorch', 'Blender API', 'C++ Extensions'],
    description:
      'Deep learning keyframe synthesis and optical motion retargeting toolkit for 3D animators. Automates micro-expressions, cloth physics stabilization, and lip-sync calibration.',
    impact: 'Reduced production timeline per character sequence from 4 days to 6 hours.',
  },
  {
    id: 'ticket-bazar',
    title: 'Ticket Bazar V2',
    tag: 'Distributed Systems',
    year: '2024',
    result: 'Handled 50,000 peak checkout operations/sec with zero dropouts',
    image: '/hero_poster.png',
    tech: ['React', 'Node.js', 'Redis', 'Socket.IO', 'PostgreSQL'],
    description:
      'High-availability peer-to-peer event ticketing platform. Designed custom concurrency control locks, instant websocket seat state sync, and secure JWT/OAuth authentication workflows.',
    impact: 'Processed over $1.2M in ticket inventory transactions with sub-100ms API response latency.',
  },
  {
    id: 'chroma-shaders',
    title: 'Chroma GPU Library',
    tag: 'Open Source',
    year: '2024',
    result: 'Open-source raymarching library starred by 10,000+ graphics creators',
    image: '/chroma_shaders.png',
    tech: ['HLSL / GLSL', 'Metal API', 'WebGPU', 'Rust'],
    description:
      'Modular GPU shader collection for atmospheric lighting, volumetric smoke, and glass refractivity. Compatible with Unity, Unreal Engine 5, and WebGPU backends.',
    impact: 'Featured in WebGL Showcase 2024 and adopted by top creative coding studios.',
  },
];

export default function SelectedWork({ onSelectStudy, setHoverPreview }) {
  return (
    <section id="work" className="section" style={{ position: 'relative' }}>
      <div className="container-custom">
        {/* Section Header */}
        <div
          className="fade-up"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '3.5rem',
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
              ✦ Selected Case Studies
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
              Engineering & Systems
            </h2>
          </div>

          <div
            style={{
              fontSize: '0.9rem',
              color: '#A69C8E',
            }}
          >
            [ 01 / 04 ]
          </div>
        </div>

        {/* Case Study Rows List */}
        <div data-stagger-parent style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="case-study-row fade-up"
              onClick={() => onSelectStudy(study)}
              onMouseEnter={() =>
                setHoverPreview({
                  image: study.image,
                  title: study.title,
                  tag: study.tag,
                })
              }
              onMouseLeave={() => setHoverPreview(null)}
            >
              {/* Tag & Year */}
              <div className="row-tag" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="pill-chip" style={{ fontSize: '0.75rem', padding: '0.25rem 0.65rem' }}>
                  {study.tag}
                </span>
                <span style={{ fontSize: '0.8125rem', color: '#A69C8E' }}>'{study.year.slice(2)}</span>
              </div>

              {/* Title */}
              <div
                className="row-title font-display"
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#F3ECE0',
                  transition: 'color 0.25s ease',
                }}
              >
                {study.title}
              </div>

              {/* Result Copy */}
              <div
                className="row-desc"
                style={{
                  fontSize: '0.9375rem',
                  color: '#A69C8E',
                  lineHeight: 1.5,
                }}
              >
                {study.result}
              </div>

              {/* Arrow Icon */}
              <div
                className="row-arrow"
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  color: '#A69C8E',
                  transition: 'transform 0.25s ease, color 0.25s ease',
                }}
              >
                <ArrowUpRight size={22} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
