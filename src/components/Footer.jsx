import React from 'react';
import { Terminal, Globe, MessageCircle, Briefcase } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass-nav" style={{ paddingTop: '64px', paddingBottom: '32px', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '40px', marginBottom: '56px' }}>

          {/* Brand */}
          <div style={{ gridColumn: 'span 2' }}>
            <div className="flex items-center gap-2" style={{ color: 'var(--color-primary)', marginBottom: '16px' }}>
              <Terminal size={22} />
              <span style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-0.5px' }}>CodeForge</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', lineHeight: '1.7', maxWidth: '280px' }}>
              The world's first Socratic AI mentor platform. Build unbreakable logic and problem-solving skills through project-based learning.
            </p>
            <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
              {[MessageCircle, Globe, Briefcase].map((Icon, i) => (
                <a key={i} href="#" onClick={e => e.preventDefault()} style={{ color: 'var(--color-text-tertiary)', transition: 'color 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.color = 'var(--color-primary)'}
                  onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-tertiary)'}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 style={{ fontWeight: '700', marginBottom: '20px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-secondary)' }}>Platform</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Curriculum', 'Skill Tree', 'AI Mentor', 'Enterprise'].map(item => (
                <li key={item}><a href="#" onClick={e => e.preventDefault()} style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.color = 'white'}
                  onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 style={{ fontWeight: '700', marginBottom: '20px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-secondary)' }}>Resources</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Blog', 'Community', 'Documentation', 'Help Center'].map(item => (
                <li key={item}><a href="#" onClick={e => e.preventDefault()} style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.color = 'white'}
                  onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontWeight: '700', marginBottom: '20px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-secondary)' }}>Legal</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
                <li key={item}><a href="#" onClick={e => e.preventDefault()} style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.color = 'white'}
                  onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ color: 'var(--color-text-tertiary)', fontSize: '13px' }}>
            © {new Date().getFullYear()} CodeForge. All rights reserved.
          </p>
          <p style={{ color: 'var(--color-text-tertiary)', fontSize: '13px' }}>
            Built with ❤️ for developers worldwide.
          </p>
        </div>
      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 640px) {
          footer .container > div:first-child > div:first-child {
            grid-column: span 1 !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
