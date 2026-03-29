import React from 'react';
import { Target, Lightbulb, CheckCircle, Bug } from 'lucide-react';

const LogoCloud = () => {
  return (
    <section className="container" style={{ padding: '60px 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="flex justify-between items-center flex-wrap gap-8 opacity-50">
        {/* Simulating the logo ipsym from the design, using our own thematic entities */}
        <div className="flex items-center gap-2 text-xl font-semibold"><Target /> Socratic.AI</div>
        <div className="flex items-center gap-2 text-xl font-semibold"><Lightbulb /> LogicParser</div>
        <div className="flex items-center gap-2 text-xl font-semibold"><CheckCircle /> SkillTree</div>
        <div className="flex items-center gap-2 text-xl font-semibold"><Bug /> BugDetective</div>
      </div>
    </section>
  );
};

export default LogoCloud;
