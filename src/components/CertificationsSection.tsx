import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

const certs = [
  {
    title: 'Machine Learning with Big Data',
    issuer: 'UC San Diego · Coursera',
    year: '2025',
    color: '#00d2ff',
  },
  {
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google · Coursera',
    year: '2025',
    color: '#A4F4FD',
  },
  {
    title: 'SQL for Career',
    issuer: 'Mounev Academy',
    year: '2024',
    color: '#7c86ff',
  },
  {
    title: 'Basic Artificial Intelligence',
    issuer: 'Mounev Academy',
    year: '2024',
    color: '#f59e0b',
  },
  {
    title: 'Fundamental Algorithm · Linux · Penetration Testing',
    issuer: 'Coding Studio',
    year: '2025',
    color: '#a855f7',
  },
  {
    title: 'Bachelor of Informatics',
    issuer: 'Telkom University · GPA 3.57 / 4.00',
    year: '2021–2025',
    color: '#10b981',
  },
]

export default function CertificationsSection() {
  const [yearly, setYearly] = useState(false)

  return (
    <section className="c3-pricing-section border-t border-white/10">
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" stitchTiles="stitch" />
          <feComponentTransfer><feFuncA type="linear" slope="0.075" /></feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="overlay" />
        </filter>
      </svg>

      <p className="c3-pricing-eyebrow">Education & Certifications</p>

      <div className="c3-watermark-container">
        <div className="c3-watermark-main">
          <span className="c3-watermark-line-1">Bachelor of</span>
          <span className="c3-watermark-line-2">Informatics</span>
        </div>
      </div>

      <div className="c3-grid">
        {/* Education card */}
        <div className="c3-card">
          <div className="c3-tier-small">Degree</div>
          <div className="c3-tier-large">3.57 GPA</div>
          <p className="c3-desc">Telkom University — Bandung, Indonesia. Bachelor of Informatics. Sept 2021 — Nov 2025.</p>
          <ul className="c3-list">
            {[
              'Database Systems · Data Mining',
              'Machine Learning · Big Data',
              'Statistics · Algorithms',
              'Thesis: Depression Detection on X (Twitter) via Hybrid CNN-BiLSTM with Word2Vec Feature Expansion and PSO',
              'Presented at ICoDSA 2025',
            ].map(item => (
              <li key={item}>
                <span className="c3-check">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <button className="c3-btn">View Thesis</button>
        </div>

        {/* Certifications card */}
        <div className="c3-card">
          <div className="c3-tier-small">Certifications</div>
          <div className="c3-tier-large">5 certs</div>
          <p className="c3-desc">Continuous learning across ML, data analytics, SQL, and AI fundamentals.</p>
          <ul className="c3-list">
            {certs.slice(0, 5).map(cert => (
              <li key={cert.title}>
                <span className="c3-check">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </span>
                <span>
                  {cert.title}
                  <br />
                  <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8em' }}>{cert.issuer} · {cert.year}</span>
                </span>
              </li>
            ))}
          </ul>
          <button className="c3-btn">View All</button>
        </div>

        {/* Research card */}
        <div className="c3-card c3-card-pro">
          <div className="c3-tier-small">Research</div>
          <div className="c3-tier-large">Published</div>
          <p className="c3-desc">Peer-reviewed research in NLP & deep learning, presented at international conference ICoDSA 2025.</p>
          <ul className="c3-list">
            {[
              'Hybrid CNN-BiLSTM architecture',
              'Word2Vec feature expansion',
              'Particle Swarm Optimization (PSO)',
              'Depression detection in social media text',
              'Presented at ICoDSA 2025',
            ].map(item => (
              <li key={item}>
                <span className="c3-check">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <button className="c3-btn">Read Paper</button>
        </div>
      </div>

      <div className="c3-toggle-wrap">
        <span style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)' }}>
          {yearly ? 'Sorted by Year' : 'Sorted by Type'}
        </span>
        <button
          className={`c3-toggle ${yearly ? 'active' : ''}`}
          onClick={() => setYearly(!yearly)}
        >
          <div className="c3-toggle-knob" />
        </button>
        <span style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)' }}>By Year</span>
      </div>
    </section>
  )
}
