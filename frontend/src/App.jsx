import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SelectedWork from './components/SelectedWork';
import TheReel from './components/TheReel';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import Footer from './components/Footer';
import CursorPreview from './components/CursorPreview';
import ContactModal from './components/ContactModal';
import CaseStudyModal from './components/CaseStudyModal';
import TrailerModal from './components/TrailerModal';
import { useScrollAnimation } from './hooks/useScrollAnimation';

export default function App() {
  const [activeMode, setActiveMode] = useState('work');
  const [contactOpen, setContactOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [hoverPreview, setHoverPreview] = useState(null);

  // Initialize IntersectionObserver scroll animations
  useScrollAnimation();

  return (
    <div style={{ backgroundColor: '#1C1917', color: '#F3ECE0', minHeight: '100vh', position: 'relative' }}>
      {/* Splash Loading Animation (First Visit Only) */}
      <LoadingScreen />

      {/* Floating Glassmorphism Nav Pill */}
      <Navbar
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Main Sections in Prompt Order */}
      <main>
        {/* 1. Hero Section (Left 2/3 text, Right 1/3 video character) */}
        <HeroSection
          activeMode={activeMode}
          setActiveMode={setActiveMode}
        />

        {/* 2. Selected Work — Case-study row list */}
        <SelectedWork
          onSelectStudy={(study) => setSelectedStudy(study)}
          setHoverPreview={setHoverPreview}
        />

        {/* 3. The Reel — Anime Series 'Ash and Echo' Showcase */}
        <TheReel
          onOpenTrailer={() => setTrailerOpen(true)}
          setHoverPreview={setHoverPreview}
        />

        {/* 4. About — Bio paragraph + Emoji fact pills */}
        <AboutSection />

        {/* 5. Skills — Categorized Chip Grid */}
        <SkillsSection />
      </main>

      {/* 6. Footer — Multi-column layout */}
      <Footer onOpenContact={() => setContactOpen(true)} />

      {/* Cursor Following Hover Preview Card */}
      <CursorPreview previewData={hoverPreview} />

      {/* Modals */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
      <TrailerModal isOpen={trailerOpen} onClose={() => setTrailerOpen(false)} />
    </div>
  );
}
