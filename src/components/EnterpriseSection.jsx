import React from 'react';
import { Shield, Users, LineChart, Globe2, Layers, CheckCircle, ArrowRight } from 'lucide-react';

const EnterpriseSection = () => {
  const solutions = [
    {
      title: 'Enterprise-Grade Security',
      desc: 'Single Sign-On (SSO), data encryption at rest, and role-based access control (RBAC) to keep your organization\'s learning data safe.',
      icon: Shield,
    },
    {
      title: 'Advanced Team Analytics',
      desc: 'Deep insights into your team\'s progress, technical skill gaps, and learning speed with custom reporting dashboards.',
      icon: LineChart,
    },
    {
      title: 'Custom Curriculum Design',
      desc: 'Build dedicated learning paths specifically for your company\'s tech stack and internal coding standards.',
      icon: Layers,
    },
    {
      title: 'Scalable Infrastructure',
      desc: 'Deploy to thousands of employees simultaneously with 99.9% uptime SLA and dedicated support 24/7.',
      icon: Globe2,
    }
  ];

  return (
    <section id="enterprise" style={{ padding: '120px 0', background: 'var(--color-bg-base)', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        
        {/* Header content */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div style={{ display: 'inline-flex', padding: '8px 16px', background: 'rgba(56, 189, 248, 0.1)', color: '#0ea5e9', borderRadius: '99px', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', border: '1px solid rgba(14, 165, 233, 0.3)', marginBottom: '24px' }}>
            Enterprise Solutions
          </div>
          <h2 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '24px', letterSpacing: '-1px' }}>
            Scale your <span className="text-gradient">engineering culture</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '19px', maxWidth: '650px', margin: '0 auto', lineHeight: '1.7' }}>
            The enterprise-ready platform for companies that want to hire, train, and retain elite technical talent through AI-driven project learning.
          </p>
        </div>

        {/* Feature Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px', marginBottom: '64px' }}>
          {solutions.map((item, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '40px', borderRadius: '24px', transition: 'all 0.3s', border: '1px solid var(--color-border)' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-primary)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border)'}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--color-primary-transparent)', border: '1px solid var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', marginBottom: '24px' }}>
                <item.icon size={28} />
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '16px', color: 'white' }}>{item.title}</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px', lineHeight: '1.7', marginBottom: '24px' }}>{item.desc}</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {['Used by Fortune 500 teams', '24/7 Priority Support', 'Dedicated Account Manager'].map((feat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--color-text-tertiary)' }}>
                    <CheckCircle size={14} color="var(--color-primary)" /> {feat}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Box */}
        <div style={{ background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(139, 92, 246, 0.1))', padding: '60px', borderRadius: '32px', border: '1px solid var(--color-border)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'relative', zIndex: 5 }}>
            <h3 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '20px' }}>Ready to transform your tech team?</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 32px', lineHeight: '1.7' }}>
              Book a personalized demo with our enterprise specialists and see how CodeForge can accelerate your onboarding and training.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <button className="btn btn-primary" style={{ padding: '16px 36px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Request Enterprise Demo <ArrowRight size={18} />
              </button>
              <button className="btn btn-secondary glass-button" style={{ padding: '16px 36px', borderRadius: '12px' }}>
                View Pricing Plans
              </button>
            </div>
          </div>
          
          {/* Background decoration */}
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'radial-gradient(circle, var(--color-primary-transparent) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        </div>

      </div>
      
      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 900px) {
          #enterprise div style { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default EnterpriseSection;
