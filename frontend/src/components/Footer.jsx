import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ onOpenContact }) {
  const [copied, setCopied] = useState(false);
  const email = 'adishjain9009@gmail.com';
  const phone = '+91 7610759476';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const socialLinks = [
    { label: 'LinkedIn', url: 'https://linkedin.com/in/adish-jain-650605248', icon: <Linkedin size={16} /> },
    { label: 'GitHub', url: 'https://github.com/AdishJain09', icon: <Github size={16} /> },
    { label: 'Ticket Bazar Live', url: 'https://ticket-bazar.vercel.app', icon: <ArrowUpRight size={16} /> },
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
              ✦ Let's Connect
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
              Building full-stack systems or AI models?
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
              Full-Stack Developer & AI/ML Engineer building scalable MERN web applications, computer vision & NLP models.
            </p>
          </div>

          {/* Column 2: Direct Email & Phone */}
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
              Contact Direct
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backgroundColor: '#262220',
                  border: '1px solid #3A342F',
                  borderRadius: '9999px',
                  padding: '0.5rem 1rem',
                  width: 'fit-content',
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

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backgroundColor: '#262220',
                  border: '1px solid #3A342F',
                  borderRadius: '9999px',
                  padding: '0.5rem 1rem',
                  width: 'fit-content',
                }}
              >
                <Phone size={15} style={{ color: '#C9A227' }} />
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  style={{
                    fontSize: '0.875rem',
                    color: '#F3ECE0',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  {phone}
                </a>
              </div>
            </div>

            {copied && (
              <div style={{ fontSize: '0.75rem', color: '#C9A227', marginTop: '0.5rem' }}>
                Copied email to clipboard!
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
              Profiles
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

          {/* Column 4: Education & Location */}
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
              Education
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                fontSize: '0.875rem',
                color: '#F3ECE0',
              }}
            >
              <div style={{ fontWeight: 600 }}>B.Tech CSE (AI/ML)</div>
              <div style={{ fontSize: '0.8125rem', color: '#A69C8E' }}>Teerthanker Mahaveer University</div>
              <div style={{ fontSize: '0.78125rem', color: '#C9A227', marginTop: '2px' }}>CGPA 7.75 (2023–2027)</div>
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
