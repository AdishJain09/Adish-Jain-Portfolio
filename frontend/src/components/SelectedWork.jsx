import React from 'react';
import { ArrowUpRight, Cpu, Code, Brain, ShieldCheck } from 'lucide-react';

export const CASE_STUDIES = [
  {
    id: 'ner-model',
    title: 'Custom NER Entity Extraction Model',
    tag: 'AI/ML & NLP',
    year: '2025',
    result: 'Boosted BERT F1-score from 72% to 91% & cut inference latency by 30%',
    image: '/ner_model.jpg',
    tech: ['Python', 'SpaCy', 'Transformers (BERT)', 'Flask API', 'RoBERTa'],
    description:
      'Developed a custom Named Entity Recognition pipeline for Infosys to extract persons, organizations, locations, and custom labels from unstructured text. Fine-tuned transformer models and integrated into a real-time Flask API.',
    impact: 'Engineered at Infosys. Reduced text processing inference time by 30% while achieving a 91% F1-score.',
  },
  {
    id: 'ticket-bazar',
    title: 'Ticket Bazar — C2C Ticket Marketplace',
    tag: 'MERN & FinTech',
    year: '2024–2026',
    result: 'Live production C2C event marketplace handling OAuth & Razorpay checkout',
    image: '/ticket_bazar_preview.jpg',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Google OAuth', 'Razorpay'],
    description:
      'Designed and deployed a full-stack C2C ticket resale platform enabling users to create events, manage listings, and securely buy/resell tickets with instant seat verification and webhook handling.',
    impact: 'Deployed live at ticket-bazar.vercel.app with Google OAuth & Razorpay integration.',
  },
  {
    id: 'ai-proctoring',
    title: 'AI Exam & Interview Proctoring System',
    tag: 'Computer Vision',
    year: '2025',
    result: '+40% detection speed & reduced manual invigilation effort by 70%',
    image: '/ai_proctoring.jpg',
    tech: ['Python', 'OpenCV', 'Flask', 'YOLO', 'Face Detection'],
    description:
      'Built an intelligent proctoring platform featuring real-time face detection, multi-person monitoring, and instant tab-switch alerts to prevent exam malpractices.',
    impact: 'Optimized Flask inference pipelines for low-latency live streaming video analysis.',
  },
  {
    id: 'pizza-delivery-mern',
    title: 'Multi-Role MERN Delivery & Inventory System',
    tag: 'Full-Stack Systems',
    year: '2026',
    result: 'Integrated node-cron inventory alerts & Razorpay webhook processing',
    image: '/pizza_delivery.jpg',
    tech: ['React', 'Node.js', 'Express', 'MongoDB Transactions', 'node-cron', 'Razorpay'],
    description:
      'Engineered a 4-role delivery platform for Oasis Infobyte with JWT authentication, real-time 5-state order tracking via polling architecture, and ACID MongoDB transactions.',
    impact: 'Automated low-stock inventory alerts via scheduled jobs to prevent race conditions during concurrent checkouts.',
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
              ✦ Featured Projects & Engineering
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
              Selected Work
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
                <span style={{ fontSize: '0.8125rem', color: '#A69C8E' }}>'{study.year.slice(-2)}</span>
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
