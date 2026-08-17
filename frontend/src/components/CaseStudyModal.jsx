import React from 'react';
import { X, ExternalLink, Code, Layers, Zap } from 'lucide-react';

export default function CaseStudyModal({ study, onClose }) {
  if (!study) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'rgba(28, 25, 23, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '720px',
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: '#262220',
          border: '1px solid #3A342F',
          borderRadius: '24px',
          padding: '2.5rem',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(201, 162, 39, 0.15)',
          position: 'relative',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            color: '#A69C8E',
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          <X size={22} />
        </button>

        {/* Hero Image Header */}
        <div
          style={{
            width: '100%',
            height: '240px',
            borderRadius: '16px',
            overflow: 'hidden',
            marginBottom: '1.75rem',
            border: '1px solid #3A342F',
          }}
        >
          <img
            src={study.image}
            alt={study.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        {/* Header Tags */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <span className="pill-chip" style={{ color: '#C9A227', borderColor: 'rgba(201, 162, 39, 0.4)' }}>
            {study.tag}
          </span>
          <span style={{ fontSize: '0.85rem', color: '#A69C8E' }}>Released in {study.year}</span>
        </div>

        {/* Title */}
        <h2 className="font-display" style={{ fontSize: '2rem', fontWeight: 700, color: '#F3ECE0', marginBottom: '1rem' }}>
          {study.title}
        </h2>

        {/* Result Highlight */}
        <div
          style={{
            backgroundColor: '#1C1917',
            borderLeft: '4px solid #C9A227',
            padding: '1rem 1.25rem',
            borderRadius: '0 12px 12px 0',
            fontSize: '0.95rem',
            color: '#F3ECE0',
            fontWeight: 600,
            marginBottom: '1.5rem',
          }}
        >
          ✦ Result: {study.result}
        </div>

        {/* Description */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#F3ECE0', marginBottom: '0.5rem' }}>
            System Architecture & Breakdown
          </h3>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: '#A69C8E' }}>
            {study.description}
          </p>
        </div>

        {/* Impact */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#F3ECE0', marginBottom: '0.5rem' }}>
            Production Impact
          </h3>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: '#A69C8E' }}>
            {study.impact}
          </p>
        </div>

        {/* Technologies Stack */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#F3ECE0', marginBottom: '0.75rem' }}>
            Technologies Used
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {study.tech.map((t, idx) => (
              <span key={idx} className="pill-chip">
                {t}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={onClose}
          className="pill-btn pill-btn-outline"
          style={{ width: '100%', padding: '0.75rem' }}
        >
          Close Case Study
        </button>
      </div>
    </div>
  );
}
