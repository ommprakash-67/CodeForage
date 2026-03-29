import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, ArrowLeft, Brain, Database, Code2, CheckCircle, Clock, Zap } from 'lucide-react';
import { CLAUDE_ROADMAP, DATA_SCIENCE_ROADMAP } from './AILearningData.js';
import { AI_ENGINEER_ROADMAP } from './AIEngineerData.js';

const ICON_MAP = { Code2, Database, Brain };
const ALL_ROADMAPS = [CLAUDE_ROADMAP, DATA_SCIENCE_ROADMAP, AI_ENGINEER_ROADMAP];

/* ─── Format description with code blocks ─── */
const FormattedDesc = ({ text, color }) => {
  const parts = text.split(/(```[\s\S]*?```)/g);
  return (
    <div style={{ fontSize: '15px', lineHeight: '1.85', color: 'var(--color-text-secondary)' }}>
      {parts.map((part, i) => {
        if (part.startsWith('```')) {
          const code = part.replace(/^```\w*\n?/, '').replace(/```$/, '');
          return (
            <pre key={i} style={{ background: '#06080f', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '16px 20px', overflowX: 'auto', fontSize: '13px', lineHeight: '1.6', margin: '14px 0', fontFamily: "'JetBrains Mono', monospace", color: '#c9d1e3', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
              {code}
            </pre>
          );
        }
        // Render **bold**, inline `code`
        return (
          <span key={i}>
            {part.split(/(\*\*.*?\*\*|`[^`]+`|\n)/g).map((chunk, j) => {
              if (chunk.startsWith('**') && chunk.endsWith('**')) return <strong key={j} style={{ color: '#e2e8f0', fontWeight: '700' }}>{chunk.slice(2, -2)}</strong>;
              if (chunk.startsWith('`') && chunk.endsWith('`')) return <code key={j} style={{ background: 'rgba(255,255,255,0.07)', padding: '1px 7px', borderRadius: '5px', fontSize: '13px', fontFamily: "'JetBrains Mono', monospace", color }}>{chunk.slice(1, -1)}</code>;
              if (chunk === '\n') return <br key={j} />;
              return chunk;
            })}
          </span>
        );
      })}
    </div>
  );
};

/* ─── Single expandable topic ─── */
const TopicCard = ({ item, color, colorBg, colorBorder, index }) => {
  const [open, setOpen] = useState(false);
  const diffColor = item.difficulty === 'Beginner' ? '#10b981' : item.difficulty === 'Intermediate' ? '#f59e0b' : '#ef4444';

  return (
    <div style={{ marginBottom: '10px', borderRadius: '14px', overflow: 'hidden', border: `1px solid ${open ? colorBorder : 'var(--color-border)'}`, transition: 'border-color 0.2s' }}>
      {/* Header */}
      <button onClick={() => setOpen(o => !o)} style={{ width: '100%', textAlign: 'left', background: open ? colorBg : 'rgba(255,255,255,0.015)', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', color: 'white', border: 'none', transition: 'background 0.2s' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: colorBg, border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, fontWeight: '800', fontSize: '12px', flexShrink: 0 }}>{index}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: '700', fontSize: '15px', marginBottom: '5px', lineHeight: '1.3' }}>{item.title}</div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {item.time && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-text-tertiary)' }}><Clock size={10} /> {item.time}</span>}
            {item.difficulty && <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '99px', background: `${diffColor}15`, color: diffColor, fontWeight: '700', border: `1px solid ${diffColor}40` }}>{item.difficulty}</span>}
          </div>
        </div>
        {open ? <ChevronDown size={16} color={color} style={{ flexShrink: 0 }} /> : <ChevronRight size={16} color="var(--color-text-tertiary)" style={{ flexShrink: 0 }} />}
      </button>

      {/* Body */}
      {open && (
        <div style={{ padding: '4px 22px 24px 22px', borderTop: `1px solid ${colorBorder}`, background: '#07090f' }}>
          <div style={{ paddingTop: '20px' }}>
            <FormattedDesc text={item.desc} color={color} />
          </div>
          {item.links?.length > 0 && (
            <div style={{ marginTop: '24px' }}>
              <p style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--color-text-tertiary)', marginBottom: '12px' }}>📚 Free Resources to Study</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {item.links.map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 16px', borderRadius: '10px', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', color, textDecoration: 'none', fontSize: '13px', fontWeight: '600', transition: 'all 0.2s', lineHeight: '1.4' }}
                    onMouseOver={e => { e.currentTarget.style.borderColor = colorBorder; e.currentTarget.style.background = colorBg; }}
                    onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.background = 'var(--color-bg-surface)'; }}
                  >
                    <ExternalLink size={13} style={{ flexShrink: 0 }} /> {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ─── Full Roadmap View ─── */
const RoadmapView = ({ roadmap, onBack }) => {
  const Icon = ICON_MAP[roadmap.icon] || Brain;
  let counter = 0;
  const total = roadmap.stages.reduce((s, st) => s + st.items.length, 0);

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Sticky header */}
      <div style={{ background: 'rgba(5,10,20,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--color-border)', position: 'sticky', top: 0, zIndex: 50, padding: '16px 0' }}>
        <div className="container" style={{ maxWidth: '860px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <button onClick={onBack} style={{ background: 'none', border: '1px solid var(--color-border)', borderRadius: '8px', padding: '8px 14px', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', flexShrink: 0 }}>
            <ArrowLeft size={14} /> Back
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: roadmap.colorBg, border: `1px solid ${roadmap.colorBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={20} color={roadmap.color} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h1 style={{ fontSize: '17px', fontWeight: '800', margin: 0, color: roadmap.color, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{roadmap.title}</h1>
              <p style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', margin: 0 }}>{roadmap.stages.length} stages · {total} topics</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container" style={{ maxWidth: '860px', paddingTop: '40px' }}>
        {/* Roadmap hero */}
        <div style={{ padding: '36px', borderRadius: '20px', background: roadmap.colorBg, border: `1px solid ${roadmap.colorBorder}`, marginBottom: '48px', textAlign: 'center' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: roadmap.colorBg, border: `2px solid ${roadmap.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Icon size={28} color={roadmap.color} />
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: roadmap.color, marginBottom: '10px' }}>{roadmap.title}</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px', maxWidth: '520px', margin: '0 auto', lineHeight: '1.7' }}>{roadmap.subtitle}</p>
        </div>

        {/* Stages */}
        {roadmap.stages.map((stage, si) => (
          <div key={si} style={{ marginBottom: '52px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', paddingBottom: '14px', borderBottom: `2px solid ${roadmap.colorBorder}` }}>
              <h2 style={{ fontSize: '20px', fontWeight: '800', color: roadmap.color, margin: 0 }}>{stage.stage}</h2>
              <span style={{ fontSize: '12px', padding: '3px 12px', background: roadmap.colorBg, color: roadmap.color, borderRadius: '99px', border: `1px solid ${roadmap.colorBorder}`, fontWeight: '700', flexShrink: 0 }}>
                {stage.items.length} topics
              </span>
            </div>
            {stage.items.map((item, ii) => {
              counter++;
              return <TopicCard key={ii} item={item} color={roadmap.color} colorBg={roadmap.colorBg} colorBorder={roadmap.colorBorder} index={counter} />;
            })}
          </div>
        ))}

        {/* Completion CTA */}
        <div style={{ textAlign: 'center', padding: '48px 32px', borderTop: '1px solid var(--color-border)', borderRadius: '20px', background: roadmap.colorBg, border: `1px solid ${roadmap.colorBorder}` }}>
          <CheckCircle size={44} color={roadmap.color} style={{ marginBottom: '16px' }} />
          <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '12px' }}>Roadmap Complete! 🎉</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px', marginBottom: '28px', maxWidth: '460px', margin: '0 auto 28px', lineHeight: '1.7' }}>
            You've seen the full path. Now apply what you learn by building real projects with CodeForge's AI Mentor.
          </p>
          <button onClick={onBack} style={{ padding: '14px 32px', background: roadmap.color, border: 'none', borderRadius: '12px', color: 'white', fontWeight: '800', fontSize: '16px', cursor: 'pointer' }}>
            ← Back to AI Hub
          </button>
        </div>
      </div>
    </div>
  );
};

/* ─── Track card on hub page ─── */
const TrackCard = ({ roadmap, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = ICON_MAP[roadmap.icon] || Brain;
  const totalTopics = roadmap.stages.reduce((s, st) => s + st.items.length, 0);

  return (
    <div onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ padding: '36px 32px', borderRadius: '22px', cursor: 'pointer', border: `1px solid ${hovered ? roadmap.colorBorder : 'var(--color-border)'}`, background: hovered ? roadmap.colorBg : 'var(--color-bg-card)', transform: hovered ? 'translateY(-5px)' : 'none', boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.4)` : '0 4px 20px rgba(0,0,0,0.2)', transition: 'all 0.3s ease' }}
    >
      <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: roadmap.colorBg, border: `2px solid ${roadmap.colorBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px' }}>
        <Icon size={28} color={roadmap.color} />
      </div>
      <h3 style={{ fontSize: '22px', fontWeight: '800', color: roadmap.color, marginBottom: '10px', letterSpacing: '-0.02em' }}>{roadmap.title}</h3>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', lineHeight: '1.7', marginBottom: '22px' }}>{roadmap.subtitle}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
        {[`${roadmap.stages.length} stages`, `${totalTopics} topics`, 'Free resources', 'Code examples'].map(tag => (
          <span key={tag} style={{ fontSize: '11px', padding: '4px 10px', background: roadmap.colorBg, color: roadmap.color, borderRadius: '99px', border: `1px solid ${roadmap.colorBorder}`, fontWeight: '700' }}>{tag}</span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: roadmap.color, fontWeight: '700', fontSize: '14px' }}>
        View Roadmap <ChevronRight size={16} />
      </div>
    </div>
  );
};

/* ─── Main Hub Page ─── */
const AILearningPage = ({ onBack, onNavigateGenerator }) => {
  const [activeRoadmap, setActiveRoadmap] = useState(null);

  if (activeRoadmap) {
    const roadmap = ALL_ROADMAPS.find(r => r.id === activeRoadmap);
    return <RoadmapView roadmap={roadmap} onBack={() => { setActiveRoadmap(null); window.scrollTo(0, 0); }} />;
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Hero */}
      <div style={{ padding: '80px 0 64px', textAlign: 'center', borderBottom: '1px solid var(--color-border)', background: 'radial-gradient(ellipse 80% 400px at 50% 0%, rgba(139,92,246,0.15), transparent)' }}>
        <div className="container">
          {onBack && (
            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '32px' }}>
              <button onClick={onBack} style={{ background: 'none', border: '1px solid var(--color-border)', borderRadius: '8px', padding: '8px 14px', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                <ArrowLeft size={14} /> Home
              </button>
            </div>
          )}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 18px', background: 'rgba(139,92,246,0.1)', borderRadius: '99px', color: '#8b5cf6', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', border: '1px solid rgba(139,92,246,0.25)', marginBottom: '24px' }}>
            <Brain size={13} /> AI Learning Hub
          </div>
          <h1 style={{ fontSize: '50px', fontWeight: '800', letterSpacing: '-0.03em', marginBottom: '18px', lineHeight: '1.1' }}>
            Your Complete <span className="text-gradient">AI Career</span> Roadmap
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px', maxWidth: '560px', margin: '0 auto 24px', lineHeight: '1.7' }}>
            3 in-depth tracks. Every topic has a full explanation, real code examples, and curated free resources — so you always know exactly what to learn and where.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '12px' }}>
            <button 
              onClick={onNavigateGenerator}
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px' }}
            >
              <Zap size={18} /> Generate Custom Roadmap
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginTop: '12px' }}>
            {[['🆓', 'All resources free'], ['💻', 'Real code examples'], ['🎓', 'Beginner friendly'], ['🔗', 'Trusted links only']].map(([icon, label]) => (
              <span key={label} style={{ color: 'var(--color-text-tertiary)', fontSize: '14px' }}>{icon} {label}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Track Cards */}
      <div className="container" style={{ paddingTop: '60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {ALL_ROADMAPS.map(roadmap => (
            <TrackCard key={roadmap.id} roadmap={roadmap} onClick={() => { setActiveRoadmap(roadmap.id); window.scrollTo(0, 0); }} />
          ))}
        </div>

        {/* Why trust us */}
        <div style={{ marginTop: '72px', padding: '48px', borderRadius: '24px', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
          <Zap size={32} color="#8b5cf6" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontSize: '26px', fontWeight: '800', marginBottom: '12px' }}>Why this roadmap works</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', maxWidth: '560px', margin: '0 auto 40px', lineHeight: '1.7' }}>
            Every topic includes real code examples you can copy and run today — not just theory. Every resource is verified, free, and used by working professionals.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', textAlign: 'left' }}>
            {[
              { icon: '💻', title: 'Real Code Examples', desc: 'Every topic has actual runnable code. Copy it, modify it, understand it — not just theory.' },
              { icon: '🎯', title: 'Plain Language', desc: 'No jargon, no PhD required. Complex concepts explained with real-world analogies.' },
              { icon: '🔗', title: 'Verified Free Links', desc: 'Resources from Kaggle, DeepLearning.AI, 3Blue1Brown, freeCodeCamp — the best in the world, all free.' },
            ].map(card => (
              <div key={card.title} style={{ padding: '24px', borderRadius: '16px', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                <div style={{ fontSize: '26px', marginBottom: '12px' }}>{card.icon}</div>
                <h4 style={{ fontWeight: '700', marginBottom: '8px', fontSize: '15px' }}>{card.title}</h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .ai-tracks-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default AILearningPage;
