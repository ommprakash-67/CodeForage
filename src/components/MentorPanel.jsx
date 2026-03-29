import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Play, FastForward, Activity, Code2, MessageSquare, Save } from 'lucide-react';

const MentorPanel = ({ project, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Real-time metrics visualization (mocked)
  const [logicScore, setLogicScore] = useState(0);
  const [codeContent, setCodeContent] = useState('');
  const [codeMode, setCodeMode] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Initial mentor greeting
    if (project) {
      setMessages([
        {
          role: 'mentor',
          content: `Welcome to the ${project.title} project. As your Socratic guide, I won't write the code for you. We will build this step-by-step. What is the first logical step required before we write any code?`
        }
      ]);
    }
  }, [project]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    // Add user message
    const userMsg = { role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate mentor response (Socratic approach)
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: 'mentor',
        content: "That's a good start, but think deeper about how we will store the temporary data in memory before saving it to the database. What data structure would be most efficient here?"
      }]);
      // Update logic score dynamically based on interaction
      setLogicScore(prev => Math.min(100, prev + Math.floor(Math.random() * 3)));
    }, 1500 + Math.random() * 2000);
  };

  const handleSubmitCode = () => {
    if (!codeContent.trim()) {
      setMessages(prev => [...prev, { role: 'mentor', content: "You haven't written any code yet. Try writing your solution before submitting!" }]);
      return;
    }
    
    // Add user submission to chat
    setMessages(prev => [...prev, { role: 'user', content: `Submitted my code for review.` }]);
    setIsTyping(true);
    
    // Simulate mentor evaluation
    setTimeout(() => {
      setIsTyping(false);
      
      if (codeContent.length < 20) {
        setMessages(prev => [...prev, { role: 'mentor', content: "This looks a bit too short. Remember to declare your variables and set up the basic logic flow. What are you missing?" }]);
      } else if (codeContent.toLowerCase().includes("for") || codeContent.toLowerCase().includes("map") || codeContent.toLowerCase().includes("function") || codeContent.toLowerCase().includes("def")) {
        setMessages(prev => [...prev, { role: 'mentor', content: "Excellent! Your code structure looks solid and handles the iteration nicely. However, what happens if the input is completely empty? How can we handle that edge case?" }]);
        setLogicScore(prev => Math.min(100, prev + 15));
      } else {
        setMessages(prev => [...prev, { role: 'mentor', content: "Good try! I see you set up the base structure. But how will we iterate over multiple items? Think about looping mechanisms." }]);
        setLogicScore(prev => Math.min(100, prev + 5));
      }
    }, 2000);
  };

  if (!project) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 80px)', background: 'var(--color-bg-base)' }}>
      {/* Top Navbar / Header for Project */}
      <div className="glass-nav flex items-center justify-between" style={{ padding: '16px 24px' }}>
        <button onClick={onBack} className="btn glass-button flex items-center gap-2" style={{ padding: '8px 16px', fontSize: '14px' }}>
          <ArrowLeft size={16} /> Back to Projects
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)' }}>
          <Activity size={18} />
          <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>Learning DNA: Level 1 {project.lang === 'py' ? 'Python' : project.lang === 'js' ? 'JavaScript' : project.lang === 'ts' ? 'TypeScript' : project.lang}</span>
        </div>
        <div style={{ fontWeight: '600' }}>Logic Score: {logicScore}/100</div>
      </div>

      {/* Main Split Interface */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* Left Side: Code Editor (Muscle Memory building) */}
        <div style={{ flex: 1, borderRight: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', background: 'var(--color-bg-surface)' }}>
           
           <div className="flex items-center justify-between" style={{ padding: '12px 24px', borderBottom: '1px solid var(--color-border)' }}>
             <div className="flex items-center gap-2">
                <Code2 size={16} color="var(--color-text-secondary)" />
                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-text-secondary)' }}>Editor</span>
                <span style={{ padding: '4px 12px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '99px', fontSize: '12px', textTransform: 'uppercase' }}>{project.lang}</span>
             </div>
             <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
               Goal: Create the initial structure for this project in {project.lang}.<br/><br/>
               <span style={{ color: '#FCD34D' }}>💡 Note:</span> I have provided a reference structure in the editor below. 
               You cannot copy-paste it. The moment you type your first character, it will disappear. 
               Look carefully and type it out yourself to build muscle memory!
             </p>
           </div>

           <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', overflowY: 'auto' }}>
             
             {/* Coding Mode Toggle */}
             <div className="flex items-center justify-center gap-4 glass-panel" style={{ padding: '12px 16px', borderRadius: '12px', width: '100%', maxWidth: '850px', marginBottom: '24px' }}>
               <button 
                 onClick={() => setCodeMode(false)}
                 className={`btn flex items-center gap-2 ${!codeMode ? 'btn-primary' : 'btn-secondary'}`}
                 style={{ flex: 1, fontSize: '13px', padding: '10px' }}
               >
                 <MessageSquare size={16} /> 1. Write Pseudocode / Logic
               </button>
               <button 
                 onClick={() => setCodeMode(true)}
                 className={`btn flex items-center gap-2 ${codeMode ? 'btn-primary' : 'btn-secondary'}`}
                 style={{ flex: 1, fontSize: '13px', padding: '10px' }}
               >
                 <Code2 size={16} /> 2. Write Syntax
               </button>
             </div>

             <div style={{ width: '100%', maxWidth: '850px', position: 'relative', display: 'flex', flexDirection: 'column' }}>
               
               {/* Mac Style Top Bar */}
               <div style={{ background: '#1c1b22', padding: '12px 16px', display: 'flex', gap: '8px', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', border: '1px solid var(--color-border)', borderBottom: 'none' }}>
                 <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#EF4444' }}></div>
                 <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#F59E0B' }}></div>
                 <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10B981' }}></div>
               </div>

               <div style={{ height: '450px', position: 'relative', display: 'flex' }}>
                 <textarea 
                   value={codeContent}
                   onChange={(e) => setCodeContent(e.target.value)}
                   placeholder={!codeMode ? "Write your unstyled pseudocode logic here..." : ""}
                   disabled={!codeMode && false} // Just for mockup purposes it's editable
                   className="glass-input"
                   style={{
                     flex: 1,
                     borderBottomLeftRadius: '12px',
                     borderBottomRightRadius: '12px',
                     padding: '24px',
                     color: 'var(--color-text-primary)',
                     fontFamily: 'monospace',
                     fontSize: '15px',
                     lineHeight: '1.8',
                     resize: 'none',
                     zIndex: 2,
                     backgroundColor: 'transparent',
                     border: 'none',
                     outline: 'none'
                   }}
                 />
                 
                 {/* Background Editor Color */}
                 <div style={{ position: 'absolute', inset: 0, background: '#0a0a0a', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px', zIndex: 0, border: '1px solid var(--color-border)', borderTop: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}></div>

                 {/* Disappearing Ghost Reference Code */}
                 {codeMode && codeContent.length === 0 && (
                   <div style={{
                     position: 'absolute',
                     top: '24px', left: '24px',
                     color: 'rgba(255, 255, 255, 0.4)',
                     fontFamily: 'monospace',
                     fontSize: '15px',
                     lineHeight: '1.8',
                     pointerEvents: 'none',
                     userSelect: 'none',
                     zIndex: 1,
                     whiteSpace: 'pre-wrap'
                   }}>
                     {project.lang === 'py' ? '# Initial Setup\ndef main():\n    # Write your logic here\n    pass\n\nif __name__ == "__main__":\n    main()' :
                      project.lang === 'java' ? '// Initial Setup\npublic class Main {\n    public static void main(String[] args) {\n        // Write logic here\n    }\n}' :
                      project.lang === 'cpp' || project.lang === 'c' ? '// Initial Setup\n#include <iostream>\n\nint main() {\n    // Write logic here\n    return 0;\n}' :
                      '// Initial Setup\nconst [data, setData] = useState([]);\n\n// Add your event handlers here'}
                   </div>
                 )}
               </div>
                 
               <div className="flex justify-end" style={{ marginTop: '24px' }}>
                 <button onClick={handleSubmitCode} className="btn btn-primary glass-button flex items-center gap-2" style={{ padding: '12px 24px', fontWeight: 'bold' }}>
                   <Play size={16} /> Submit & Evaluate
                 </button>
               </div>
             </div>
           </div>
        </div>

        {/* Right Side: Mentor Chat (Fixed Chatbot Sidebar Width) */}
        <div style={{ width: '450px', flexShrink: 0, display: 'flex', flexDirection: 'column', background: 'var(--color-bg-base)' }}>
          
          <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)' }}>
             <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Socratic Mentor</h3>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
             {messages.map((msg, idx) => (
               <div key={idx} style={{ 
                 display: 'flex', 
                 flexDirection: 'column',
                 alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start'
               }}>
                 <div style={{ 
                    padding: '16px', 
                    borderRadius: '16px',
                    maxWidth: '85%',
                    backgroundColor: msg.role === 'user' ? 'rgba(0, 208, 132, 0.1)' : 'var(--color-bg-card)',
                    border: msg.role === 'user' ? '1px solid rgba(0, 208, 132, 0.3)' : '1px solid var(--color-border)',
                    borderBottomRightRadius: msg.role === 'user' ? '0px' : '16px',
                    borderBottomLeftRadius: msg.role === 'mentor' ? '0px' : '16px',
                 }}>
                   <p style={{ color: 'var(--color-text-primary)', fontSize: '15px', lineHeight: '1.6' }}>{msg.content}</p>
                 </div>
               </div>
             ))}
             {isTyping && (
               <div style={{ alignSelf: 'flex-start', padding: '12px 16px', background: 'var(--color-bg-card)', borderRadius: '16px', borderBottomLeftRadius: 0, border: '1px solid var(--color-border)' }}>
                 <div style={{ display: 'flex', gap: '6px' }}>
                   <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)', animation: 'pulse 1s infinite alternate' }}></div>
                   <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)', animation: 'pulse 1s infinite alternate 0.2s' }}></div>
                   <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)', animation: 'pulse 1s infinite alternate 0.4s' }}></div>
                 </div>
               </div>
             )}
             <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: '24px', borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-surface)' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Reply to mentor..."
                className="glass-input"
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  color: 'var(--color-text-primary)'
                }}
              />
              <button 
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="btn btn-primary glass-button flex items-center justify-center p-0" 
                style={{ width: '56px', height: '56px', borderRadius: '12px', opacity: !inputValue.trim() ? 0.5 : 1 }}
              >
                <FastForward size={24} />
              </button>
            </div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '12px', textAlign: 'center' }}>
               The mentor will not write the code for you. It will only guide your logic.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default MentorPanel;
