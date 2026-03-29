import React, { useState } from 'react';
import { ArrowRight, ArrowUp, X, User, Clock } from 'lucide-react';

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const posts = [
    {
      id: 1,
      title: "The Rise of 'Vibe Coding': What Is It?",
      excerpt: "Writing code is no longer about remembering syntax. It's about matching the vibic flow of AI reasoning.",
      author: "Alex Jenkins",
      date: "Oct 24, 2026",
      readTime: "5 min read",
      content: [
        "Vibe coding is the new paradigm where developers don't write every individual line of code. Instead, they write high-level architectural intentions, and AI agents write the actual logic.",
        "The term comes from the feeling of 'vibing' with the AI—providing it with a canvas, setting the design system, and iteratively nudging it toward your vision. You are no longer just a typist.",
        "To vibe code successfully, you must start thinking like a Director of Engineering. Your job is to describe the seamless flow of data, break complex requirements into small logical chunks, and review the pull requests your AI assistant generates."
      ]
    },
    {
      id: 2,
      title: "How to Effectively Pair Program with AI",
      excerpt: "The difference between a junior developer and a 10x engineer is how they prompt the AI.",
      author: "Maria Garcia",
      date: "Oct 22, 2026",
      readTime: "7 min read",
      content: [
        "AI coding tools like GitHub Copilot and Cursor are powerful, but only if you use them correctly. If you ask a vague question, you will get a hallucinated, buggy answer.",
        "The secret to coding with AI is to provide rich context. Instead of saying 'build a login form', you should prompt: 'Create a React login component using Firebase auth and glassmorphism styling, keeping state minimal and ensuring error handling is robust.'",
        "Never trust the AI blindly. Use AI to generate the heavy boilerplate and solve syntax issues, but deploy your human intellect to review the security, scalability, and user flow of the application."
      ]
    },
    {
      id: 3,
      title: "Why You Must Learn AI Coding Immediately",
      excerpt: "The gap between developers who use AI and those who don't is widening every single day.",
      author: "David Chen",
      date: "Oct 18, 2026",
      readTime: "4 min read",
      content: [
        "We are in the middle of the greatest shift in modern technology. Developers who stubbornly refuse to learn AI workflows are currently competing against developers who can build at 10x the speed.",
        "Learning how to leverage AI tools allows you to focus purely on the architecture and user experience rather than getting stuck debugging a missing semicolon for three hours.",
        "If you don't adapt to AI-assisted development, you risk becoming obsolete. But if you embrace it, you become a one-person software agency capable of shipping entire robust platforms in a matter of days."
      ]
    },
    {
      id: 4,
      title: "The Importance of AI in Today's Generation",
      excerpt: "Why artificial intelligence is the most critical skill for the next decade.",
      author: "Sarah Lewis",
      date: "Sep 30, 2026",
      readTime: "6 min read",
      content: [
        "In today's generation, AI is no longer a futuristic concept—it is the absolute baseline. From healthcare to finance to software engineering, AI is drastically reducing the cost of intelligence.",
        "For the upcoming generation of software developers, understanding how Large Language Models operate, how they evaluate context, and how they fail is crucial. We are quickly transitioning from the Information Age into the Intelligence Age.",
        "The developers of tomorrow won't just link databases to frontends; they will build intelligent agents that interact with users on a deeply personal, intuitive level. Mastering this now puts you years ahead of the curve."
      ]
    },
    {
      id: 5,
      title: "Stop Memorizing Syntax, Start Directing AI",
      excerpt: "The ultimate goal of software engineering has changed. Here is how your mindset needs to adapt.",
      author: "Alex Jenkins",
      date: "Sep 15, 2026",
      readTime: "8 min read",
      content: [
        "Ten years ago, a great developer was someone who memorized the entire standard library of their language. Today, that knowledge is commoditized and instantly searchable via AI.",
        "The highest-paid engineers no longer spend their time writing loops. They spend their time designing systems, orchestrating microservices, ensuring security, and strategically directing AI models.",
        "Shift your focus toward understanding fundamental logic, system design, and product thinking. The AI can write the syntax beautifully, but you must be the visionary who defines the product."
      ]
    },
    {
      id: 6,
      title: "Will AI Replace Software Engineers? The Truth",
      excerpt: "The question everyone is asking, and the nuanced answer you need to hear.",
      author: "Maria Garcia",
      date: "Aug 02, 2026",
      readTime: "5 min read",
      content: [
        "The short answer is no, AI will not replace software engineers. However, software engineers who use AI will absolutely replace the software engineers who refuse to use it.",
        "AI excels at generating code blocks, writing unit tests, and spotting bugs. It is terrible at understanding human emotions, deciphering ambiguous business requirements, and taking legal or ethical accountability for a system.",
        "As long as humans are the end-users of software, human engineers will be required to design the software. Your job as a creator is safe, provided you upgrade your toolset and adapt."
      ]
    }
  ];

  const displayedPosts = showAll ? posts : posts.slice(0, 3);

  return (
    <section id="blog" className="container" style={{ padding: '120px 0' }}>
      {selectedPost && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(3, 0, 8, 0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '750px', maxHeight: '90vh', overflowY: 'auto', padding: '48px', position: 'relative', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
            <button onClick={() => setSelectedPost(null)} style={{ position: 'absolute', right: '24px', top: '24px', background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', borderRadius: '50%', padding: '8px', cursor: 'pointer', transition: 'all 0.2s', zIndex: 10 }} onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
              <X size={20} />
            </button>
            <div style={{ color: 'var(--color-primary)', fontSize: '14px', marginBottom: '16px', fontWeight: 'bold', letterSpacing: '1px' }}>{selectedPost.date}</div>
            <h2 style={{ fontSize: '36px', marginBottom: '24px', lineHeight: '1.2' }}>{selectedPost.title}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '40px', color: 'var(--color-text-secondary)', fontSize: '15px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><User size={16} /> {selectedPost.author}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={16} /> {selectedPost.readTime}</span>
            </div>
            
            <div style={{ fontSize: '18px', lineHeight: '1.8', color: 'var(--color-text-primary)' }}>
                {selectedPost.content.map((paragraph, index) => (
                  <p key={index} style={{ marginBottom: '24px', color: 'var(--color-text-secondary)' }}>
                    {paragraph}
                  </p>
                ))}
            </div>
            
            <div style={{ marginTop: '56px', paddingTop: '32px', borderTop: '1px solid var(--color-border)', textAlign: 'center' }}>
                <button onClick={() => setSelectedPost(null)} className="btn btn-secondary glass-button" style={{ padding: '12px 32px' }}>Return to Articles</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '64px', flexWrap: 'wrap', gap: '24px' }}>
        <div>
          <div style={{ color: 'var(--color-primary)', fontSize: '12px', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px' }}>
            [ KNOWLEDGE BASE ]
          </div>
          <h2 style={{ fontSize: '40px', marginBottom: '16px', fontWeight: '600' }}>Latest <span style={{ color: 'var(--color-primary)' }}>Insights</span></h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px' }}>Read how top engineers think, not just how they type.</p>
        </div>
        <button 
          onClick={() => setShowAll(!showAll)}
          className="btn glass-button" 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', padding: '14px 28px' }}
        >
          {showAll ? (
            <>View Less <ArrowUp size={16} color="var(--color-primary)" /></>
          ) : (
            <>View All Articles <ArrowRight size={16} color="var(--color-primary)" /></>
          )}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '32px' }}>
        {displayedPosts.map(post => (
          <div 
            key={post.id} 
            className="glass-panel" 
            style={{ 
              padding: '40px 32px', 
              display: 'flex', 
              flexDirection: 'column',
              transition: 'transform 0.3s ease, border-color 0.3s ease',
              cursor: 'pointer'
            }}
            onClick={() => setSelectedPost(post)}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ color: 'var(--color-primary)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>{post.date}</div>
              <div style={{ color: 'var(--color-text-tertiary)', fontSize: '13px' }}>{post.readTime}</div>
            </div>
            
            <h3 style={{ fontSize: '22px', marginBottom: '16px', lineHeight: '1.4', fontWeight: '600', color: 'var(--color-text-primary)' }}>{post.title}</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', marginBottom: '32px', lineHeight: '1.6', flex: 1 }}>{post.excerpt}</p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', fontSize: '14px', fontWeight: '600', marginTop: 'auto' }}>
              Read Article <ArrowRight size={16} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
