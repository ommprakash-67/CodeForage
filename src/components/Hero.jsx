import React from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';

const Hero = ({ onStartMentor }) => {
  return (
    <section className="container" style={{ textAlign: 'center', paddingTop: '100px', paddingBottom: '80px' }}>

      {/* Badge */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        padding: '6px 16px', borderRadius: '99px',
        background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.25)',
        fontSize: '13px', color: 'var(--color-primary)', marginBottom: '32px',
        fontWeight: '600'
      }}>
        <Sparkles size={13} /> AI-Powered · Socratic Method · Project-Based Learning
      </div>

      {/* Headline */}
      <h1 className="hero-title" style={{
        fontSize: '64px', fontWeight: '800', letterSpacing: '-0.04em',
        maxWidth: '860px', margin: '0 auto 24px auto', lineHeight: '1.05'
      }}>
        The <span className="text-gradient">AI Mentor</span><br />your students need
      </h1>

      {/* Subtext */}
      <p className="hero-desc" style={{
        fontSize: '20px', color: 'var(--color-text-secondary)',
        maxWidth: '580px', margin: '0 auto 48px auto', lineHeight: '1.6'
      }}>
        Our Socratic AI enhances your coding curriculum with real project-based learning — building unbreakable logic and problem-solving skills from day one.
      </p>

      {/* CTA Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '80px' }}>
        <button
          className="btn btn-primary"
          onClick={onStartMentor}
          style={{ padding: '16px 36px', fontSize: '17px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          Try Mentor Now
        </button>
        <button
          className="btn glass-button"
          onClick={() => window.scrollBy({ top: 600, behavior: 'smooth' })}
          style={{ padding: '16px 32px', fontSize: '17px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          Learn More <ChevronRight size={18} />
        </button>
      </div>

      {/* Dashboard Mockup */}
      <div className="glass-panel" style={{
        width: '100%', maxWidth: '960px', margin: '0 auto',
        padding: '28px', borderRadius: '20px', overflow: 'hidden',
        boxShadow: '0 40px 80px rgba(6,182,212,0.15), 0 0 0 1px rgba(6,182,212,0.1)',
        position: 'relative'
      }}>
        {/* Mac-style dots */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {['#EF4444','#F59E0B','#10B981'].map(c => (
            <div key={c} style={{ width: '12px', height: '12px', borderRadius: '50%', background: c }} />
          ))}
          <div style={{ flex: 1, height: '12px', borderRadius: '6px', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', maxWidth: '240px', margin: '0 auto' }} />
        </div>

        {/* Mockup content grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px' }}>
          {/* Left panel */}
          <div style={{ background: 'var(--color-bg-surface)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {['Variables & Types', 'Functions & Scope', 'Arrays & Loops', 'Objects & Classes'].map((item, i) => (
              <div key={item} style={{ padding: '10px 12px', borderRadius: '8px', background: i === 1 ? 'rgba(6,182,212,0.12)' : 'transparent', border: `1px solid ${i === 1 ? 'rgba(6,182,212,0.3)' : 'var(--color-border)'}`, fontSize: '13px', color: i === 1 ? 'var(--color-primary)' : 'var(--color-text-secondary)', textAlign: 'left' }}>
                {item}
              </div>
            ))}
          </div>
          {/* Right panel — code editor look */}
          <div style={{ background: '#0a0f1a', borderRadius: '12px', padding: '16px', fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', lineHeight: '1.7', textAlign: 'left' }}>
            <div style={{ color: '#6b7280', marginBottom: '8px' }}>// CodeForge AI Mentor</div>
            <div><span style={{ color: '#818cf8' }}>function</span> <span style={{ color: '#06b6d4' }}>findMax</span><span style={{ color: '#f0f4ff' }}>(arr) {'{'}</span></div>
            <div style={{ paddingLeft: '20px' }}><span style={{ color: '#818cf8' }}>let</span> <span style={{ color: '#f0f4ff' }}>max = arr[0];</span></div>
            <div style={{ paddingLeft: '20px' }}><span style={{ color: '#818cf8' }}>for</span> <span style={{ color: '#f0f4ff' }}>(let i = 1; i &lt; arr.length; i++) {'{'}</span></div>
            <div style={{ paddingLeft: '40px', color: '#6b7280' }}>// Can you see the bug?</div>
            <div style={{ paddingLeft: '20px', color: '#f0f4ff' }}>{'}'}</div>
            <div style={{ color: '#f0f4ff' }}>{'}'}</div>
            <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(6,182,212,0.08)', borderRadius: '8px', border: '1px solid rgba(6,182,212,0.2)', color: 'var(--color-text-secondary)', fontSize: '12px' }}>
              🤖 <strong style={{ color: 'var(--color-primary)' }}>AI Mentor:</strong> Great attempt! What do you think happens to <code style={{ color: '#f472b6', background: 'rgba(244,114,182,0.1)', padding: '1px 5px', borderRadius: '3px' }}>max</code> if arr is empty?
            </div>
          </div>
        </div>
      </div>

      {/* Mobile styles */}
      <style>{`
        @media (max-width: 768px) {
          .hero-title { font-size: 38px !important; }
          .hero-desc { font-size: 16px !important; }
          .hero-mockup-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .hero-title { font-size: 32px !important; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
