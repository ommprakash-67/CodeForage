import React from 'react';
import { Target, Zap, Infinity as InfinityIcon, ArrowRight } from 'lucide-react';

const Features = () => {
  return (
    <section id="features" className="container" style={{ padding: '100px 0' }}>

      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <h2 style={{ fontSize: '44px', fontWeight: '800', marginBottom: '16px', letterSpacing: '-1px' }}>
          Access to the <span className="text-gradient">future of learning</span>
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px', maxWidth: '580px', margin: '0 auto', lineHeight: '1.7' }}>
          Replace traditional tutorials with interactive, AI-driven project building that forces true comprehension.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>

        {/* Large card — span 2 */}
        <div className="glass-panel features-span2" style={{ gridColumn: 'span 2', padding: '48px', position: 'relative', overflow: 'hidden', minHeight: '280px' }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', padding: '12px', background: 'var(--color-bg-glass)', borderRadius: '12px', border: '1px solid var(--color-border)', marginBottom: '24px', color: 'var(--color-primary)' }}>
              <Target size={32} />
            </div>
            <h3 style={{ fontSize: '26px', marginBottom: '14px', fontWeight: '700' }}>Scalability in Education</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px', lineHeight: '1.7', maxWidth: '420px' }}>
              Train thousands of students with a 1-on-1 mentor experience. The Socratic engine adapts to each student's unique pace and logic gaps.
            </p>
          </div>
          <div style={{ position: 'absolute', right: '-40px', top: '-40px', width: '280px', height: '280px', borderRadius: '50%', background: 'radial-gradient(circle, var(--color-primary-transparent) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
        </div>

        {/* Small card */}
        <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '280px' }}>
          <div style={{ color: 'var(--color-primary)', marginBottom: '20px' }}><Zap size={32} /></div>
          <h3 style={{ fontSize: '22px', marginBottom: '12px', fontWeight: '700' }}>Real-time Logic Scoring</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', lineHeight: '1.7' }}>
            Instant evaluation of pseudocode before a single line of syntax is written.
          </p>
        </div>

        {/* Small card */}
        <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '280px' }}>
          <div style={{ color: 'var(--color-primary)', marginBottom: '20px' }}><InfinityIcon size={32} /></div>
          <h3 style={{ fontSize: '22px', marginBottom: '12px', fontWeight: '700' }}>Infinite Patience</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', lineHeight: '1.7' }}>
            The mentor never tires of explaining concepts or guiding through complex debugging sessions.
          </p>
        </div>

        {/* Large card — span 2 */}
        <div className="glass-panel features-span2" style={{ gridColumn: 'span 2', padding: '48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px', minHeight: '280px' }}>
          <div>
            <h3 style={{ fontSize: '28px', marginBottom: '14px', fontWeight: '700' }}>Analytics Dashboard</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px', lineHeight: '1.7', maxWidth: '280px', marginBottom: '24px' }}>
              Track cognitive growth of your students. See exactly where they struggle and where they excel.
            </p>
            <button className="btn btn-secondary glass-button" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              View Demo <ArrowRight size={16} />
            </button>
          </div>
          {/* Mini graph */}
          <div style={{ width: '260px', height: '160px', background: 'var(--color-bg-glass)', borderRadius: '16px', border: '1px solid var(--color-border)', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%', position: 'absolute', bottom: 0 }}>
              <path d="M0,100 L0,80 Q25,90 50,60 T100,20 L100,100 Z" fill="var(--color-primary-transparent)" />
              <path d="M0,80 Q25,90 50,60 T100,20" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
            </svg>
          </div>
        </div>

      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 900px) {
          .features-grid { grid-template-columns: 1fr !important; }
          .features-span2 { grid-column: span 1 !important; }
          .features-grid > div { min-height: 220px !important; }
        }
      `}</style>
    </section>
  );
};

export default Features;
