import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import Features from './components/Features';
import NeuralArchitecture from './components/NeuralArchitecture';
import EnterpriseSection from './components/EnterpriseSection';
import SkillTreeSection from './components/SkillTreeSection';
import ProjectSelection from './components/ProjectSelection';
import MentorPanel from './components/MentorPanel';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import AILearningPage from './components/AILearningPage';
import RoadmapGeneratorPage from './components/RoadmapGeneratorPage';
import { auth, onAuthStateChanged, signOut as firebaseSignOut } from './firebase.js';
import './index.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentView, setCurrentView] = useState('landing');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!auth || !onAuthStateChanged) return;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
    });
    return () => unsubscribe();
  }, []);

  const handleStartLearning = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    } else {
      setCurrentView('projects');
      window.scrollTo(0, 0);
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setShowAuthModal(false);
    setCurrentView('projects');
    window.scrollTo(0, 0);
  };

  const handleSelectProject = (project) => {
    setActiveProject(project);
    setCurrentView('mentor');
    window.scrollTo(0, 0);
  };

  const handleLogout = async () => {
    try {
      if (auth) await firebaseSignOut(auth);
    } catch (e) { console.warn(e); }
    setIsAuthenticated(false);
    setCurrentView('landing');
    setActiveProject(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app-container">
      <Navbar
        onStartLearning={handleStartLearning}
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
        onNavigateHome={() => { setCurrentView('landing'); window.scrollTo(0, 0); }}
        onNavigateAI={() => { setCurrentView('ai'); window.scrollTo(0, 0); }}
      />

      {currentView === 'landing' && (
        <main>
          <Hero onStartMentor={handleStartLearning} />
          <LogoCloud />
          <Features />
          <NeuralArchitecture onNavigateGenerator={() => { setCurrentView('roadmap-generator'); window.scrollTo(0,0); }} />
          <EnterpriseSection />
          <SkillTreeSection />
        </main>
      )}

      {currentView === 'ai' && (
        <main>
          <AILearningPage 
            onBack={() => { setCurrentView('landing'); window.scrollTo(0,0); }} 
            onNavigateGenerator={() => { setCurrentView('roadmap-generator'); window.scrollTo(0,0); }}
          />
        </main>
      )}

      {currentView === 'roadmap-generator' && (
        <main>
          <RoadmapGeneratorPage onBack={() => { setCurrentView('ai'); window.scrollTo(0,0); }} />
        </main>
      )}

      {currentView === 'projects' && (
        <main>
          <ProjectSelection onSelectProject={handleSelectProject} />
        </main>
      )}

      {currentView === 'mentor' && activeProject && (
        <MentorPanel
          project={activeProject}
          onBack={() => { setCurrentView('projects'); window.scrollTo(0, 0); }}
        />
      )}

      {currentView !== 'mentor' && <Footer />}

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
