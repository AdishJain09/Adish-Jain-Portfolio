import React, { useState, useEffect } from 'react';
import { Sparkles, Send } from 'lucide-react';

export default function Navbar({ activeMode, setActiveMode, onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Spring entrance animation on mount
    const timer = setTimeout(() => setMounted(true), 100);

    const handleScroll = () => {
      if (window.scrollY > 24) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleToggleMode = (mode) => {
    setActiveMode(mode);
    const targetSection = document.getElementById(mode === 'work' ? 'work' : 'reel');
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`nav-pill-container ${scrolled ? 'nav-pill-scrolled' : ''}`}
      style={{
        transform: mounted
          ? scrolled
            ? 'translateX(-50%) scale(0.97)'
            : 'translateX(-50%) translateY(0)'
          : 'translateX(-50%) translateY(-100px)',
        transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
      }}
    >
      <nav className="nav-pill" aria-label="Main Navigation">
        {/* Left Wordmark */}
        <a
          href="#"
          className="font-display"
          style={{
            color: '#F3ECE0',
            fontWeight: 700,
            fontSize: '1.05rem',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            letterSpacing: '-0.02em',
          }}
        >
          <span style={{ color: '#C9A227', fontSize: '0.9rem' }}>✦</span>
          <span>Adish.</span>
        </a>

        {/* Center Segmented Toggle Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#1C1917',
            padding: '3px',
            borderRadius: '9999px',
            border: '1px solid #3A342F',
            position: 'relative',
          }}
        >
          <button
            onClick={() => handleToggleMode('work')}
            style={{
              padding: '0.35rem 0.95rem',
              borderRadius: '9999px',
              fontSize: '0.8125rem',
              fontWeight: activeMode === 'work' ? 700 : 500,
              color: activeMode === 'work' ? '#1C1917' : '#A69C8E',
              backgroundColor: activeMode === 'work' ? '#C9A227' : 'transparent',
              border: 'none',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: activeMode === 'work' ? '0 2px 10px rgba(201, 162, 39, 0.35)' : 'none',
            }}
          >
            Work
          </button>
          <button
            onClick={() => handleToggleMode('reel')}
            style={{
              padding: '0.35rem 0.95rem',
              borderRadius: '9999px',
              fontSize: '0.8125rem',
              fontWeight: activeMode === 'reel' ? 700 : 500,
              color: activeMode === 'reel' ? '#1C1917' : '#A69C8E',
              backgroundColor: activeMode === 'reel' ? '#C9A227' : 'transparent',
              border: 'none',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: activeMode === 'reel' ? '0 2px 10px rgba(201, 162, 39, 0.35)' : 'none',
            }}
          >
            Reel
          </button>
        </div>

        {/* Right 'Say Hi' CTA */}
        <button
          onClick={onOpenContact}
          className="pill-btn pill-btn-glass"
          style={{
            fontSize: '0.8125rem',
            padding: '0.45rem 1rem',
          }}
        >
          <Send size={13} style={{ strokeWidth: 2.2 }} />
          <span>Say Hi</span>
        </button>
      </nav>
    </div>
  );
}
