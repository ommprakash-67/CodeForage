import React, { useState } from 'react';
import { Brain, Cpu, Database, Globe, Activity, Sparkles, Server, Zap, Info, Play, CheckCircle } from 'lucide-react';

const NeuralArchitecture = ({ onNavigateGenerator }) => {
  const [prompt, setPrompt] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [nodes, setNodes] = useState([]);
  const [activeNode, setActiveNode] = useState(null);

  const handleAnalyze = () => {
    if (!prompt.trim()) return;
    setIsAnalyzing(true);
    setShowResult(false);
    setActiveNode(null);
    
    // Simulate complex neural decoding
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResult(true);
      // Generate synthetic architecture tree with beginner translations
      setNodes([
        { 
          id: 'ui', 
          icon: Globe, 
          label: 'Client Interface Layer', 
          desc: 'React + Glassmorphism UX Engine', 
          delay: 0,
          beginnerDesc: 'Think of this as the "Face" or the "Dashboard" of your app. Just like the steering wheel of a car, this is what your users will actually see and interact with. We use a tool called React to build buttons and screens quickly, and "Glassmorphism" to make it look like beautiful frosted glass.'
        },
        { 
          id: 'api', 
          icon: Server, 
          label: 'API Gateway & Routing', 
          desc: 'GraphQL / REST Hybrid with rate limiting', 
          delay: 400,
          beginnerDesc: 'Imagine this as the "Waiter" at a restaurant. When a user clicks a button on your app (the customer), the Waiter (API) safely takes that request, runs to the kitchen to get the data, and brings it back securely without letting the customer enter the kitchen.'
        },
        { 
          id: 'logic', 
          icon: Cpu, 
          label: 'Vibe Engine (Core Logic)', 
          desc: 'Real-time Processing & State Management', 
          delay: 800,
          beginnerDesc: 'This is the "Brain" of your application. It contains the actual rules of your business. If a user logs in, the Brain mathematically decides if they typed the right password. It handles all the heavy lifting and calculations behind the scenes.'
        },
        { 
          id: 'db', 
          icon: Database, 
          label: 'Distributed Data Storage', 
          desc: 'Vector DB + PostgreSQL for persistence', 
          delay: 1200,
          beginnerDesc: 'This is the "Filing Cabinet" or "Long-term Memory" of your app. Without this, your app would forget everything the moment you close it. We use databases to permanently and securely save user passwords, chat history, and image uploads.'
        },
      ]);
    }, 2500);
  };

  return (
    <section className="container" style={{ padding: '100px 0', borderTop: '1px solid var(--color-border)' }}>
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
         <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'var(--color-primary-transparent)', borderRadius: '99px', color: 'var(--color-primary)', fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px', border: '1px solid rgba(6,182,212, 0.4)', boxShadow: '0 0 20px rgba(6,182,212, 0.2)' }}>
           <Sparkles size={16} /> Industry-First Feature
         </div>
         <h2 style={{ fontSize: '48px', fontWeight: '700', marginBottom: '24px', lineHeight: '1.2' }}>Neural Architecture <span style={{ color: 'var(--color-primary)' }}>Generator</span></h2>
         <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px', maxWidth: '650px', margin: '0 auto', lineHeight: '1.6' }}>
           Don't know where to start? Type your chaotic app idea below. Our AI won't just write code—it will instantly generate and visualize the elegant engineering architecture for you.
         </p>
      </div>

      <div className="glass-panel" style={{ maxWidth: '900px', margin: '0 auto', padding: '48px', borderRadius: '24px', position: 'relative', overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)' }}>
        
        {/* Animated Background Mesh */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: 'radial-gradient(var(--color-primary) 1px, transparent 1px)', backgroundSize: '30px 30px', zIndex: 0 }}></div>

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div style={{ display: 'flex', width: '100%', maxWidth: '650px', gap: '16px', marginBottom: '56px' }}>
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A decentralized platform for musicians..."
              className="glass-input"
              style={{ flex: 1, padding: '20px 24px', borderRadius: '16px', fontSize: '16px', color: 'white', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-surface)' }}
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            />
            <button 
              onClick={handleAnalyze}
              className="btn btn-primary glass-button flex items-center gap-2"
              style={{ padding: '0 32px', borderRadius: '16px', fontWeight: 'bold', fontSize: '15px' }}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? <Activity className="animate-spin" size={20} /> : <Zap size={20} />}
              Architect
            </button>
          </div>

          {/* Visualization Area */}
          <div style={{ width: '100%', minHeight: '350px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
             
             {isAnalyzing && (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', color: 'var(--color-primary)' }}>
                 <Brain size={80} style={{ animation: 'pulse 1.5s infinite alternate', filter: 'drop-shadow(0 0 30px rgba(6,182,212, 0.8))' }} />
                 <div style={{ fontSize: '16px', fontWeight: 'bold', letterSpacing: '3px', textTransform: 'uppercase', animation: 'pulse 1.5s infinite alternate' }}>Synthesizing Cognitive Blueprint...</div>
               </div>
             )}

             {showResult && (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', position: 'relative' }}>
                 {nodes.map((node, index) => (
                   <React.Fragment key={node.id}>
                     
                     {/* Interactive Clickable Node */}
                     <div 
                       onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
                       style={{ 
                         display: 'flex', flexDirection: 'column', padding: '24px 32px', borderRadius: '16px', 
                         width: '100%', maxWidth: '550px', 
                         border: activeNode === node.id ? '1px solid var(--color-primary)' : '1px solid rgba(6,182,212, 0.2)',
                         backgroundColor: activeNode === node.id ? 'rgba(6,182,212, 0.1)' : 'var(--color-bg-card)',
                         boxShadow: activeNode === node.id ? '0 0 40px rgba(6,182,212, 0.3)' : '0 0 10px rgba(0,0,0,0.5)',
                         animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
                         animationDelay: `${node.delay}ms`,
                         opacity: 0,
                         transform: 'translateY(20px)',
                         cursor: 'pointer',
                         transition: 'all 0.3s ease',
                         position: 'relative',
                         overflow: 'hidden'
                       }}
                       onMouseOver={(e) => {
                         if (activeNode !== node.id) e.currentTarget.style.borderColor = 'rgba(6,182,212, 0.5)';
                       }}
                       onMouseOut={(e) => {
                         if (activeNode !== node.id) e.currentTarget.style.borderColor = 'rgba(6,182,212, 0.2)';
                       }}
                     >
                       {/* Top Visible Block */}
                       <div style={{ display: 'flex', alignItems: 'center', gap: '24px', width: '100%' }}>
                           <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--color-primary-transparent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', flexShrink: 0 }}>
                             <node.icon size={30} />
                           </div>
                           <div style={{ flex: 1 }}>
                             <h4 style={{ fontSize: '19px', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>{node.label}</h4>
                             <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', lineHeight: '1.5', marginBottom: '12px' }}>{node.desc}</p>
                             
                             {/* Click to learn indicator */}
                             <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-primary)', fontSize: '13px', fontWeight: 'bold', opacity: 0.8 }}>
                               <Info size={14} /> {activeNode === node.id ? 'Close AI Explanation' : 'Click for Beginner Explanation'}
                             </div>
                           </div>
                       </div>
                       
                       {/* Expanded Beginner Explanation Block */}
                       <div style={{ 
                         maxHeight: activeNode === node.id ? '500px' : '0px', 
                         opacity: activeNode === node.id ? 1 : 0, 
                         overflow: 'hidden', 
                         transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)' 
                       }}>
                           <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid rgba(6,182,212, 0.2)', color: 'var(--color-text-primary)' }}>
                               <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', color: '#FCD34D', alignItems: 'center' }}>
                                  <Brain size={18} />
                                  <span style={{ fontWeight: 'bold', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>AI Translation</span>
                               </div>
                               <p style={{ fontSize: '15px', lineHeight: '1.6', color: 'var(--color-text-secondary)' }}>
                                 {node.beginnerDesc}
                               </p>
                           </div>
                       </div>
                     </div>
                     
                     {/* Connecting Animated Line */}
                     {index < nodes.length - 1 && (
                       <div style={{ 
                         height: '48px', width: '2px', 
                         background: 'linear-gradient(to bottom, var(--color-primary), transparent)',
                         margin: '8px 0',
                         animation: `fadeIn 0.4s ease-out forwards`,
                         animationDelay: `${node.delay + 300}ms`,
                         opacity: 0,
                         filter: 'drop-shadow(0 0 10px var(--color-primary))'
                       }} />
                     )}
                   </React.Fragment>
                 ))}
                    {/* Final Roadmap CTA */}
                    <div style={{ marginTop: '40px', textAlign: 'center', animation: 'fadeInUp 0.6s ease-out forwards', animationDelay: '1.5s', opacity: 0 }}>
                      <p style={{ color: 'var(--color-text-tertiary)', fontSize: '14px', marginBottom: '16px' }}>
                        Ready to start building this architecture?
                      </p>
                      <button 
                        onClick={onNavigateGenerator}
                        className="btn btn-primary"
                        style={{ padding: '14px 32px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                      >
                        <Zap size={18} /> Generate Step-by-Step Roadmap
                      </button>
                    </div>
                  </div>
                )}

                {!isAnalyzing && !showResult && (
                  <div style={{ color: 'var(--color-text-tertiary)', fontSize: '15px', textAlign: 'center', fontStyle: 'italic', padding: '40px', border: '1px dashed var(--color-border)', borderRadius: '16px', width: '100%', maxWidth: '550px' }}>
                    Awaiting input parameters to synthesize your neural blueprint...
                  </div>
                )}
          </div>

        </div>
      </div>
      
      {/* Required Keyframes for Animation */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scaleY(0); transform-origin: top; }
          to { opacity: 1; transform: scaleY(1); transform-origin: top; }
        }
      `}</style>
    </section>
  );
};

export default NeuralArchitecture;
