import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Dna, 
  BrainCircuit, 
  CheckCircle2, 
  Circle, 
  ArrowLeft, 
  Zap, 
  MessageSquare, 
  LineChart, 
  ShieldCheck, 
  Box,
  ChevronRight,
  ChevronDown,
  Loader2,
  Trophy,
  ExternalLink,
  BookOpen,
  Lock,
  Unlock
} from 'lucide-react';

/* ─── Robust Roadmap Templates ─── */
const ROADMAP_TEMPLATES = {
  general: [
    { 
      id: 'g1', 
      title: 'Phase 1: First Principles & Logic', 
      desc: 'Master the "Why" before the "How". Understand core engineering concepts.', 
      icon: BrainCircuit,
      longDesc: 'Before writing code, you must understand how computer logic works. This stage covers control flow, variables, and the mental model of an engineer. You will learn to break down complex problems into small, logical steps.',
      details: 'Focus on pseudocode and algorithmic thinking. This is the foundation of all advanced development.',
      resource: { label: 'Watch: Programming Fundamentals (YouTube)', url: 'https://www.youtube.com/watch?v=zOjov-2OZ0E' }
    },
    { 
      id: 'g2', 
      title: 'Phase 2: Modern Tooling Ecosystem', 
      desc: 'Configure your professional workspace and AI assistants.', 
      icon: Box,
      longDesc: 'A craftsman is only as good as their tools. In this phase, you will set up VS Code, learn the terminal (CLI), and integrate Claude Code or GPT-4 for AI-assisted development.',
      details: 'Install Node.js, Git, and your preferred IDE. Learn basic terminal commands like cd, ls, and mkdir.',
      resource: { label: 'Tutorial: Modern Developer Setup', url: 'https://www.youtube.com/watch?v=fS6uJDPH_44' }
    },
    { 
      id: 'g3', 
      title: 'Phase 3: Implementation Patterns', 
      desc: 'Build scalable features using industry-standard patterns.', 
      icon: Zap,
      longDesc: 'Learn how professional apps are structured. This covers Component-based architecture, State Management, and the client-server relationship. You won\'t just write code; you\'ll write "Clean Code".',
      details: 'Study React components, props, and hooks. Understand how data flows through a modern web application.',
      resource: { label: 'Guide: Software Design Patterns', url: 'https://www.freecodecamp.org/news/software-design-patterns-explained/' }
    },
    { 
      id: 'g4', 
      title: 'Phase 4: Optimization & Performance', 
      desc: 'Make it fast, efficient, and production-ready.', 
      icon: LineChart,
      longDesc: 'Performance matters. In this intensive stage, you\'ll learn how to optimize database queries, minimize bundle sizes, and use caching to make your app feel lightning-fast.',
      details: 'Learn about Big O notation, lazy loading in React, and backend caching strategies with Redis or similar.',
      resource: { label: 'Read: Web Performance Optimization', url: 'https://web.dev/learn/performance' }
    },
    { 
      id: 'g5', 
      title: 'Phase 5: Pro-Level Deployment', 
      desc: 'Launch your project with security and global scalability.', 
      icon: ShieldCheck,
      longDesc: 'The final step. Deploy your application to the cloud (Vercel, AWS, or Railway). Learn about environment variables, SSL certificates, and basic security guardrails.',
      details: 'Configure CI/CD pipelines and set up monitoring to track errors in real-time after launch.',
      resource: { label: 'Watch: Full Stack Deployment Guide', url: 'https://www.youtube.com/watch?v=M576u6Omw3M' }
    },
  ],
  ai: [
    { 
      id: 'a1', 
      title: 'Stage 1: LLM Prompt Engineering', 
      desc: 'Learn to talk to AI like a Silicon Valley pro.', 
      icon: MessageSquare,
      longDesc: 'LLMs are sensitive to HOW you ask. This stage covers System Prompts, XML tagging, and Few-shot prompting. You will learn to extract precise, high-quality code from Claude and OpenAI.',
      details: 'Practice writing XML-structured prompts for complex tasks. Learn to use personas to calibrate AI output.',
      resource: { label: 'Course: Prompt Engineering for Developers', url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/' }
    },
    { 
      id: 'a2', 
      title: 'Stage 2: AI API Integration', 
      desc: 'Connect the brain to your app using secure API calls.', 
      icon: Box,
      longDesc: 'Take AI out of the chat box and into your code. Learn how to securely handle API keys, stream responses for a "typing" effect, and handle errors when the AI is overloaded.',
      details: 'Build a boilerplate Python/Node.js app that calls the Anthropic SDK and renders the response.',
      resource: { label: 'Docs: Anthropic Quickstart Guide', url: 'https://docs.anthropic.com/en/api/getting-started' }
    },
    { 
      id: 'a3', 
      title: 'Stage 3: Vector Databases & RAG', 
      desc: 'Give your AI long-term memory and access to your files.', 
      icon: BrainCircuit,
      longDesc: 'Retrieval Augmented Generation (RAG) is the industry standard. In this stage, you will learn to use Pinecone or ChromaDB to store documents as "embeddings" for the AI to search.',
      details: 'Implement a "Chat with your PDF" feature using text-embedding models and a vector database.',
      resource: { label: 'Tutorial: Building RAG From Scratch', url: 'https://www.youtube.com/watch?v=klTvEwg3oJ4' }
    },
    { 
      id: 'a4', 
      title: 'Stage 4: Autonomous AI Agents', 
      desc: 'Build AI that can take actions, not just talk.', 
      icon: Zap,
      longDesc: 'Agents use tools (functions) to solve multi-step problems. Learn to give your AI "hands" so it can browse the web, write files, or query your database autonomously.',
      details: 'Study LangGraph or AutoGPT patterns for loop-based agency. Implement a simple "Research Agent".',
      resource: { label: 'Guide: What are AI Agents?', url: 'https://www.anthropic.com/research/building-effective-agents' }
    },
    { 
      id: 'a5', 
      title: 'Stage 5: Production & Benchmarking', 
      desc: 'Evaluate and launch your AI app safely.', 
      icon: ShieldCheck,
      longDesc: 'AI can be unpredictable. This final stage covers "Evaluations" (Evals) to ensure accuracy and "Guardrails" to prevent prompt injections or inappropriate outputs.',
      details: 'Learn to use tools like Helicone for observability and build a custom eval suite for your specific use case.',
      resource: { label: 'Watch: AI Evaluation Strategies', url: 'https://www.youtube.com/watch?v=F8NKVhkZZWI' }
    },
  ]
};

const RoadmapGeneratorPage = ({ onBack }) => {
  const [interest, setInterest] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRoadmap, setGeneratedRoadmap] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  
  const [masteredItems, setMasteredItems] = useState(() => {
    const saved = localStorage.getItem('mastered_items_v2');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [clickedLinks, setClickedLinks] = useState(() => {
    const saved = localStorage.getItem('clicked_links');
    return saved ? JSON.parse(saved) : [];
  });

  const [logicScore, setLogicScore] = useState(0);

  // Persistence
  useEffect(() => {
    localStorage.setItem('mastered_items_v2', JSON.stringify(masteredItems));
    localStorage.setItem('clicked_links', JSON.stringify(clickedLinks));
    setLogicScore(masteredItems.length * 20);
  }, [masteredItems, clickedLinks]);

  const handleGenerate = () => {
    if (!interest.trim()) return;
    setIsGenerating(true);
    setExpandedId(null);
    
    setTimeout(() => {
      const template = interest.toLowerCase().includes('ai') ? ROADMAP_TEMPLATES.ai : ROADMAP_TEMPLATES.general;
      setGeneratedRoadmap({
        title: interest,
        steps: template
      });
      setIsGenerating(false);
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }, 2500);
  };

  const toggleMastery = (id) => {
    if (!clickedLinks.includes(id)) return; // Gated logic: must click resource first
    
    const newMastered = masteredItems.includes(id)
      ? masteredItems.filter(i => i !== id)
      : [...masteredItems, id];
    setMasteredItems(newMastered);
  };

  const handleLinkClick = (id, url) => {
    if (!clickedLinks.includes(id)) {
      setClickedLinks([...clickedLinks, id]);
    }
    window.open(url, '_blank');
  };

  return (
    <div className="roadmap-generator-container" style={{ minHeight: '100vh', background: 'var(--color-bg-base)', padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '850px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '60px', textAlign: 'center' }}>
          <button onClick={onBack} style={{ background: 'none', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '10px 18px', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px', fontSize: '14px', transition: 'all 0.2s' }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--color-primary)'} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--color-border)'}>
            <ArrowLeft size={16} /> Back to Hub
          </button>
          
          <div style={{ display: 'inline-flex', padding: '12px', background: 'var(--color-primary-transparent)', borderRadius: '16px', border: '1px solid var(--color-primary)', marginBottom: '24px', color: 'var(--color-primary)' }}>
            <BrainCircuit size={40} />
          </div>
          <h1 style={{ fontSize: '56px', fontWeight: '800', marginBottom: '16px', letterSpacing: '-0.03em' }}>
            Interactive AI <span className="text-gradient">Generator</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '20px', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            Type your specific interest. We'll build a gated, interactive roadmap that tracks your real progress.
          </p>
        </div>

        {/* Improved Search Bar */}
        <div className="glass-panel" style={{ padding: '40px', marginBottom: '60px', boxShadow: '0 30px 60px rgba(0,0,0,0.4)', position: 'relative', overflow: 'hidden', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
          <div style={{ display: 'flex', gap: '20px', position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, position: 'relative', minWidth: '280px' }}>
              <Search style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-tertiary)' }} size={24} />
              <input 
                type="text" 
                placeholder="What do you want to master? e.g. 'AI Coding Agent' or 'Advanced UI'" 
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                style={{ width: '100%', padding: '20px 20px 20px 60px', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--color-border)', borderRadius: '18px', color: 'white', fontSize: '18px', outline: 'none', transition: 'all 0.3s' }}
                onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
            </div>
            <button 
              className="btn btn-primary" 
              onClick={handleGenerate} 
              disabled={isGenerating || !interest.trim()}
              style={{ padding: '0 40px', display: 'flex', alignItems: 'center', gap: '10px', height: '66px', borderRadius: '18px', fontSize: '18px', fontWeight: '800' }}
            >
              {isGenerating ? <Loader2 className="animate-spin" size={24} /> : <Zap size={22} />}
              {isGenerating ? 'Analyzing System...' : 'Build Roadmap'}
            </button>
          </div>
          {isGenerating && (
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(90deg, transparent, rgba(0,242,255,0.08), transparent)', animation: 'shimmer 1.2s infinite', zIndex: 0 }} />
          )}
        </div>

        {/* Results Section */}
        {generatedRoadmap && (
          <div style={{ animation: 'fadeIn 0.6s ease-out' }}>
            
            {/* Real Stats Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '48px' }}>
              <div className="glass-panel" style={{ padding: '28px', textAlign: 'center', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
                <div style={{ color: 'var(--color-primary)', marginBottom: '10px' }}><Dna size={28} /></div>
                <div style={{ fontSize: '32px', fontWeight: '900', letterSpacing: '-1px' }}>{logicScore}%</div>
                <div style={{ fontSize: '13px', color: 'var(--color-text-tertiary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Learning DNA</div>
              </div>
              <div className="glass-panel" style={{ padding: '28px', textAlign: 'center', border: '1px solid rgba(253, 224, 71, 0.2)' }}>
                <div style={{ color: '#FDE047', marginBottom: '10px' }}><Trophy size={28} /></div>
                <div style={{ fontSize: '32px', fontWeight: '900', letterSpacing: '-1px' }}>{masteredItems.length}/{generatedRoadmap.steps.length}</div>
                <div style={{ fontSize: '13px', color: 'var(--color-text-tertiary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Masteries</div>
              </div>
              <div className="glass-panel" style={{ padding: '28px', textAlign: 'center', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
                <div style={{ color: '#38BDF8', marginBottom: '10px' }}><Zap size={28} /></div>
                <div style={{ fontSize: '32px', fontWeight: '900', letterSpacing: '-1px' }}>{masteredItems.length >= 3 ? 'Elite' : 'Novice'}</div>
                <div style={{ fontSize: '13px', color: 'var(--color-text-tertiary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Current Rank</div>
              </div>
            </div>

            <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '40px', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
              Roadmap for: <span style={{ color: 'white' }}>{generatedRoadmap.title}</span>
            </h2>

            {/* Interactive Steps with Accordion */}
            <div className="roadmap-stack" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {generatedRoadmap.steps.map((step, idx) => {
                const isExpanded = expandedId === step.id;
                const isMastered = masteredItems.includes(step.id);
                const isLinkOpened = clickedLinks.includes(step.id);
                const StepIcon = step.icon;
                
                return (
                  <div key={step.id} style={{ borderRadius: '24px', overflow: 'hidden', border: `1px solid ${isExpanded ? 'var(--color-primary)' : isMastered ? 'rgba(0, 242, 255, 0.2)' : 'var(--color-border)'}`, background: isExpanded ? 'rgba(6, 182, 212, 0.05)' : 'var(--color-bg-card)', transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                    
                    {/* Step Header */}
                    <button 
                      onClick={() => setExpandedId(isExpanded ? null : step.id)}
                      style={{ width: '100%', padding: '24px 32px', display: 'flex', alignItems: 'center', gap: '20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', color: 'white' }}
                    >
                      <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: isMastered ? 'var(--color-primary)' : 'rgba(255,255,255,0.03)', border: `1px solid ${isMastered ? 'var(--color-primary)' : 'var(--color-border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: isMastered ? 'var(--color-bg-base)' : 'var(--color-text-tertiary)', transition: 'all 0.3s' }}>
                        {isMastered ? <CheckCircle2 size={24} /> : <StepIcon size={24} />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '4px', letterSpacing: '-0.01em', color: isMastered ? 'var(--color-primary)' : 'white' }}>{step.title}</h3>
                        <p style={{ color: 'var(--color-text-tertiary)', fontSize: '14px' }}>{step.desc}</p>
                      </div>
                      <div style={{ color: 'var(--color-text-tertiary)' }}>
                        {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                      </div>
                    </button>

                    {/* Step Details (Expanded) */}
                    <div style={{ 
                      maxHeight: isExpanded ? '800px' : '0px', 
                      opacity: isExpanded ? 1 : 0, 
                      overflow: 'hidden', 
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      background: 'rgba(0,0,0,0.2)'
                    }}>
                      <div style={{ padding: '0 32px 32px 100px' }}>
                        
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '24px' }}>
                           <h4 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--color-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                             <BookOpen size={16} /> Technical Deep Dive
                           </h4>
                           <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', lineHeight: '1.7', marginBottom: '24px' }}>
                             {step.longDesc}
                           </p>

                           <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '32px' }}>
                              <p style={{ color: 'var(--color-text-tertiary)', fontSize: '14px', fontStyle: 'italic', lineHeight: '1.6' }}>
                                <span style={{ fontWeight: '800', color: 'white', notItalic: true }}>Pro Tip:</span> {step.details}
                              </p>
                           </div>

                           <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                              <button 
                                onClick={() => handleLinkClick(step.id, step.resource.url)}
                                className="btn btn-secondary"
                                style={{ padding: '12px 24px', borderRadius: '12px', fontSize: '14px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}
                              >
                                <ExternalLink size={16} /> {step.resource.label}
                              </button>
                              
                              <button 
                                onClick={() => toggleMastery(step.id)}
                                disabled={!isLinkOpened}
                                style={{ 
                                  padding: '12px 24px', 
                                  borderRadius: '12px', 
                                  fontSize: '14px', 
                                  fontWeight: '800', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  gap: '8px',
                                  cursor: isLinkOpened ? 'pointer' : 'not-allowed',
                                  background: isMastered ? '#10b981' : isLinkOpened ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
                                  color: isMastered || isLinkOpened ? 'var(--color-bg-base)' : 'rgba(255,255,255,0.4)',
                                  border: 'none',
                                  transition: 'all 0.2s'
                                }}
                              >
                                {isMastered ? <><CheckCircle2 size={16} /> Mastered</> : isLinkOpened ? <><Unlock size={16} /> Mark as Done</> : <><Lock size={16} /> Mark as Done</>}
                              </button>
                           </div>
                           {!isLinkOpened && (
                             <p style={{ marginTop: '12px', color: '#ff9800', fontSize: '12px', fontWeight: '700' }}>
                               ⚠️ You must visit the resource link before marking this stage as done!
                             </p>
                           )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Achievement Footer */}
            {masteredItems.length === generatedRoadmap.steps.length && (
              <div className="glass-panel" style={{ padding: '60px 40px', textAlign: 'center', marginTop: '60px', border: '2px solid var(--color-primary)', background: 'radial-gradient(circle at center, rgba(0,242,255,0.1), transparent)', animation: 'bounce 0.6s ease' }}>
                <Trophy size={80} color="#FDE047" style={{ marginBottom: '24px', filter: 'drop-shadow(0 0 20px rgba(253, 224, 71, 0.4))' }} />
                <h2 style={{ fontSize: '36px', fontWeight: '900', marginBottom: '16px', letterSpacing: '-0.03em' }}>Journey Complete! 🎉</h2>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px', maxWidth: '520px', margin: '0 auto 32px', lineHeight: '1.7' }}>
                  You have successfully analyzed, studied, and mastered the roadmap for <span style={{ color: 'white', fontWeight: '800' }}>{generatedRoadmap.title}</span>. Your Logic DNA is now at peak performance.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
                  <button className="btn btn-primary" onClick={onBack} style={{ padding: '16px 40px', borderRadius: '16px', fontSize: '16px' }}>Start Coding Project</button>
                  <button className="btn btn-secondary glass-button" onClick={() => { setGeneratedRoadmap(null); setInterest(''); }} style={{ padding: '16px 40px', borderRadius: '16px', fontSize: '16px' }}>Generate New Path</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transition-timing-function: cubic-bezier(0.215, 0.610, 0.355, 1.000); transform: translate3d(0,0,0); }
          40%, 43% { transition-timing-function: cubic-bezier(0.755, 0.050, 0.855, 0.060); transform: translate3d(0, -30px, 0); }
          70% { transition-timing-function: cubic-bezier(0.755, 0.050, 0.855, 0.060); transform: translate3d(0, -15px, 0); }
          90% { transform: translate3d(0,-4px,0); }
        }
        .roadmap-stack > div:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
      `}</style>
    </div>
  );
};

export default RoadmapGeneratorPage;
