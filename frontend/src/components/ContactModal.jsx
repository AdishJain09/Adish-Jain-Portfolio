import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    projectType: 'Engineering / WebGL',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2400);
  };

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
          maxWidth: '520px',
          backgroundColor: '#262220',
          border: '1px solid #3A342F',
          borderRadius: '24px',
          padding: '2.25rem',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7), 0 0 30px rgba(201, 162, 39, 0.15)',
          position: 'relative',
          animation: 'fadeInScale 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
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
          <X size={20} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <CheckCircle2 size={48} style={{ color: '#C9A227', margin: '0 auto 1rem auto' }} />
            <h3 className="font-display" style={{ fontSize: '1.5rem', color: '#F3ECE0', marginBottom: '0.5rem' }}>
              Message Dispatched!
            </h3>
            <p style={{ color: '#A69C8E', fontSize: '0.95rem' }}>
              Thanks for reaching out! Adish will respond within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '1.5rem' }}>
              <div
                style={{
                  fontSize: '0.8125rem',
                  color: '#C9A227',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '0.4rem',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}
              >
                ✦ Say Hi
              </div>
              <h3 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 700, color: '#F3ECE0' }}>
                Start a Conversation
              </h3>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#A69C8E', marginBottom: '0.4rem' }}>
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Mercer"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    backgroundColor: '#1C1917',
                    border: '1px solid #3A342F',
                    borderRadius: '12px',
                    color: '#F3ECE0',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#A69C8E', marginBottom: '0.4rem' }}>
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    backgroundColor: '#1C1917',
                    border: '1px solid #3A342F',
                    borderRadius: '12px',
                    color: '#F3ECE0',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#A69C8E', marginBottom: '0.4rem' }}>
                  Project Interest
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    backgroundColor: '#1C1917',
                    border: '1px solid #3A342F',
                    borderRadius: '12px',
                    color: '#F3ECE0',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                >
                  <option>Engineering / WebGL Engine</option>
                  <option>3D Animation / Character Rigging</option>
                  <option>Technical Consulting / Architecture</option>
                  <option>Other Collaboration</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', color: '#A69C8E', marginBottom: '0.4rem' }}>
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your goals, timelines, or project vision..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    backgroundColor: '#1C1917',
                    border: '1px solid #3A342F',
                    borderRadius: '12px',
                    color: '#F3ECE0',
                    fontSize: '0.9rem',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                />
              </div>

              <button
                type="submit"
                className="pill-btn pill-btn-solid"
                style={{
                  width: '100%',
                  padding: '0.85rem',
                  fontSize: '0.95rem',
                  marginTop: '0.5rem',
                }}
              >
                <Send size={16} />
                <span>Send Message</span>
              </button>
            </form>
          </>
        )}
      </div>

      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
