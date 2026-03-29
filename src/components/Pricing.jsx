import React from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="pricing" className="container" style={{ padding: '80px 0', borderTop: '1px solid var(--color-border)' }}>
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <h2 style={{ fontSize: '48px', fontWeight: '600', marginBottom: '16px' }}>Transparent <span className="text-gradient">Pricing</span></h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px' }}>Invest in logic. Upgrade your brain.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        
        {/* Basic Tier */}
        <div className="glass-panel" style={{ padding: '40px', position: 'relative' }}>
          <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>Hobby</h3>
          <div style={{ fontSize: '48px', fontWeight: '700', marginBottom: '24px' }}>$0<span style={{ fontSize: '16px', color: 'var(--color-text-secondary)', fontWeight: '400' }}>/mo</span></div>
          <button className="btn btn-secondary glass-button" style={{ width: '100%', marginBottom: '32px' }}>Get Started</button>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {['1 Project path', 'Basic Socratic Chat', 'Community Forums'].map((feature, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px' }}>
                <Check size={18} color="var(--color-text-secondary)" /> {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Pro Tier */}
        <div className="glass-panel" style={{ padding: '40px', position: 'relative', border: '1px solid var(--color-primary)' }}>
          <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-primary)', color: '#000', padding: '4px 16px', borderRadius: '99px', fontSize: '12px', fontWeight: '600' }}>MOST POPULAR</div>
          <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>Pro Coder</h3>
          <div style={{ fontSize: '48px', fontWeight: '700', marginBottom: '24px' }}>$29<span style={{ fontSize: '16px', color: 'var(--color-text-secondary)', fontWeight: '400' }}>/mo</span></div>
          <button className="btn btn-primary glass-button" style={{ width: '100%', marginBottom: '32px' }}>Upgrade to Pro</button>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {['Unlimited Projects', 'Advanced Mentor Logic', 'Real-time Bug Detective', 'Private Discord'].map((feature, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px' }}>
                <Check size={18} color="var(--color-primary)" /> {feature}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Pricing;
