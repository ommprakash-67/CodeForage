import React, { useState } from 'react';
import { Terminal, Lock, LogOut, Menu, X } from 'lucide-react';

const Navbar = ({ onStartLearning, isAuthenticated, onLogout, onNavigateHome, onNavigateAI }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: 'Home', action: () => { onNavigateHome(); setMenuOpen(false); } },
    { label: 'Projects', action: () => { onStartLearning(); setMenuOpen(false); } },
    { label: 'AI Hub', action: () => { if(onNavigateAI) onNavigateAI(); setMenuOpen(false); } },
    { label: 'Blog', action: () => { setMenuOpen(false); } },
  ];

  return (
    <nav className="glass-nav" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container flex justify-between items-center" style={{ height: '72px' }}>
        
        {/* Logo */}
        <div
          onClick={() => { onNavigateHome(); setMenuOpen(false); }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', cursor: 'pointer', flexShrink: 0 }}
        >
          <Terminal size={22} />
          <span style={{ fontSize: '19px', fontWeight: '800', letterSpacing: '-0.5px' }}>CodeForge</span>
        </div>

        {/* Desktop Nav Links */}
        <div className="flex items-center gap-6" style={{ fontSize: '14px' }}>
          <div style={{ display: 'flex', gap: '8px' }} className="desktop-nav">
            {links.map(l => (
              <button key={l.label} onClick={l.action} style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', fontFamily: 'Inter,sans-serif', fontSize: '14px', padding: '8px 12px', borderRadius: '8px', transition: 'color 0.2s' }}
                onMouseOver={e => e.currentTarget.style.color = 'white'}
                onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
              >{l.label}</button>
            ))}
          </div>

          {/* Auth Button — desktop */}
          <div className="desktop-nav">
            {!isAuthenticated ? (
              <button className="btn btn-primary" onClick={onStartLearning} style={{ padding: '10px 20px', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Lock size={14} /> Start Learning
              </button>
            ) : (
              <button className="btn glass-button" onClick={onLogout} style={{ padding: '10px 20px', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LogOut size={14} /> Log Out
              </button>
            )}
          </div>

          {/* Hamburger — mobile only */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMenuOpen(o => !o)}
            style={{ background: 'none', border: '1px solid var(--color-border)', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: 'white', display: 'none' }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(5,10,20,0.97)', borderTop: '1px solid var(--color-border)', padding: '20px 24px 24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {links.map(l => (
            <button key={l.label} onClick={l.action} style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', fontFamily: 'Inter,sans-serif', fontSize: '16px', padding: '12px 0', textAlign: 'left', borderBottom: '1px solid var(--color-border)', width: '100%' }}>
              {l.label}
            </button>
          ))}
          <div style={{ paddingTop: '12px' }}>
            {!isAuthenticated ? (
              <button className="btn btn-primary" onClick={() => { onStartLearning(); setMenuOpen(false); }} style={{ width: '100%', padding: '14px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Lock size={16} /> Start Learning
              </button>
            ) : (
              <button className="btn glass-button" onClick={() => { onLogout(); setMenuOpen(false); }} style={{ width: '100%', padding: '14px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <LogOut size={16} /> Log Out
              </button>
            )}
          </div>
        </div>
      )}

      {/* Responsive CSS injected inline */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-toggle { display: flex !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
