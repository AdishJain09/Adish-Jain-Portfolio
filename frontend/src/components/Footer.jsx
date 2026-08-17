import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, Github, Linkedin, Twitter, Mail, MapPin } from 'lucide-react';

export default function Footer({ onOpenContact }) {
  const [copied, setCopied] = useState(false);
  const email = 'adishjain.work@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const socialLinks = [
    { label: 'LinkedIn', url: 'https://linkedin.com/in/adishjain', icon: <Linkedin size={16} /> },
    { label: 'GitHub', url: 'https://github.com/adishjain', icon: <Github size={16} /> },
    { label: 'ArtStation', url: 'https://artstation.com/adishjain', icon: <ArrowUpRight size={16} /> },
    { label: 'Twitter / X', url: 'https://x.com/adishjain', icon: <Twitter size={16} /> },
  ];

  return (
    <footer
      style={{
        backgroundColor: '#151312',
        borderTop: '1px solid #3A342F',
        paddingTop: '5rem',
        paddingBottom: '3rem',
        position: 'relative',
      }}
    >
      <div className="container-custom">
        {/* Top Callout Banner */}
        <div
          className="fade-up"
          style={{
            backgroundColor: '#262220',
            border: '1px solid #3A342F',
            borderRadius: '24px',
            padding: '3rem 2.5rem',
            marginBottom: '4.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '2rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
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
              ✦ Let's Collaborate
            </div>
            <h3
              className="font-display"
              style={{
                fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                fontWeight: 700,
                color: '#F3ECE0',
                letterSpacing: '-0.02em',
              }}
            >
              Have an ambitious project in mind?
            </h3>
          </div>

          <button
            onClick={onOpenContact}
            className="pill-btn pill-btn-solid"
            style={{
              padding: '0.85rem 2.2rem',
              fontSize: '1rem',
            }}
          >
            <span>Start a conversation</span>
            <ArrowUpRight size={18} />
          </button>
        </div>

        {/* Multi-Column Layout */}
        <div
          className="fade-up"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2.5rem',
            paddingBottom: '3.5rem',
            borderBottom: '1px solid #3A342F',
          }}
        >
          {/* Column 1: Brand & Bio */}
          <div style={{ gridColumn: '1 / span 4' }}>
            <div
              className="font-display"
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#F3ECE0',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <span style={{ color: '#C9A227' }}>✦</span>
              <span>Adish Jain.</span>
            </div>
            <p
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.6,
                color: '#A69C8E',
                maxWidth: '320px',
              }}
            >
              Software Engineer & 3D Animator crafting high-performance code and cinematic animation.
            </p>
          </div>

          {/* Column 2: Direct Email */}
          <div style={{ gridColumn: '5 / span 4' }}>
            <div
              style={{
                fontSize: '0.8125rem',
                color: '#C9A227',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '1rem',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              Email Direct
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                backgroundColor: '#262220',
                border: '1px solid #3A342F',
                borderRadius: '9999px',
                padding: '0.5rem 1rem',
                marginBottom: '0.75rem',
              }}
            >
              <Mail size={15} style={{ color: '#C9A227' }} />
              <a
                href={`mailto:${email}`}
                style={{
                  fontSize: '0.875rem',
                  color: '#F3ECE0',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                {email}
              </a>
              <button
                onClick={handleCopyEmail}
                title="Copy Email"
                style={{
                  background: 'none',
                  border: 'none',
                  color: copied ? '#C9A227' : '#A69C8E',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            {copied && (
              <div style={{ fontSize: '0.75rem', color: '#C9A227' }}>
                Copied to clipboard!
              </div>
            )}
          </div>

          {/* Column 3: Elsewhere / Socials */}
          <div style={{ gridColumn: '9 / span 2' }}>
            <div
              style={{
                fontSize: '0.8125rem',
                color: '#C9A227',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '1rem',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              Elsewhere
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {socialLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '0.875rem',
                      color: '#A69C8E',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#C9A227')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#A69C8E')}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location */}
          <div style={{ gridColumn: '11 / span 2' }}>
            <div
              style={{
                fontSize: '0.8125rem',
                color: '#C9A227',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '1rem',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              Based In
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.875rem',
                color: '#F3ECE0',
              }}
            >
              <MapPin size={16} style={{ color: '#C9A227' }} />
              <span>San Francisco, CA</span>
            </div>
          </div>
        </div>

        {/* Copyright Line */}
        <div
          style={{
            paddingTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8125rem',
            color: '#A69C8E',
          }}
        >
          <div>© {new Date().getFullYear()} Adish Jain. All rights reserved.</div>
          <div>Designed in visual style of michaeltsirakis.com</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer .container-custom > div:nth-child(2) {
            grid-template-columns: 1fr 1fr !important;
          }
          footer .container-custom > div:nth-child(2) > div:first-child {
            grid-column: 1 / -1 !important;
          }
        }
      `}</style>
    </footer>
  );
}
