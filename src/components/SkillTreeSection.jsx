import React from 'react';

const SkillTreeSection = () => {
  return (
    <section id="skill-tree" className="container" style={{ padding: '80px 0', borderTop: '1px solid var(--color-border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '64px', flexWrap: 'wrap', gap: '32px' }}>
        
        {/* Left Side: Graphic */}
        <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', height: '400px', borderRadius: '50%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', width: '80%', height: '80%', borderRadius: '50%', border: '1px dashed var(--color-border)' }}></div>
            <div style={{ position: 'absolute', width: '60%', height: '60%', borderRadius: '50%', border: '1px dashed var(--color-border)' }}></div>
            
            {/* Core Node */}
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary) 0%, #000 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px', zIndex: 2, boxShadow: '0 0 30px rgba(0,208,132,0.4)', textAlign: 'center' }}>
              Logic<br/>Core
            </div>

            {/* Orbiting Nodes */}
            {[
              { label: 'Data Str.', top: '10%', left: '50%' },
              { label: 'Algos', top: '50%', left: '10%' },
              { label: 'Sys Design', top: '80%', left: '75%' },
              { label: 'Architecture', top: '30%', left: '85%' },
            ].map((node, i) => (
              <div key={i} className="glass-panel" style={{ position: 'absolute', top: node.top, left: node.left, transform: 'translate(-50%, -50%)', padding: '8px 16px', borderRadius: '99px', fontSize: '12px', fontWeight: 'bold' }}>
                {node.label}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Text */}
        <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ color: 'var(--color-primary)', fontSize: '14px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px' }}>Dynamic Skill Tree</div>
          <h2 style={{ fontSize: '40px', fontWeight: '600', marginBottom: '24px', lineHeight: '1.2' }}>Visualize Your Cognitive Growth</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px', lineHeight: '1.6', marginBottom: '32px' }}>
            CodeForge maps your understanding of fundamental computer science concepts based on your interaction with the mentor. 
          </p>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              "Unlock specialized curriculum paths automatically as you prove mastery",
              "Identify foundational gaps blocking advanced learning",
              "Earn verifiable cryptographic proof of your problem-solving capabilities"
            ].map((text, i) => (
              <li key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-primary-transparent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', fontSize: '12px', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>{i + 1}</div>
                <span style={{ color: 'var(--color-text-secondary)', fontSize: '16px', lineHeight: '1.5' }}>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        
      </div>
    </section>
  );
};

export default SkillTreeSection;
