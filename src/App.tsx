import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { HeroSection } from './components/HeroSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { ReachStatsSection } from './components/ReachStatsSection';
import { MediaPartnersSection } from './components/MediaPartnersSection';
import { RateCardSection } from './components/RateCardSection';
import { ContactSection } from './components/ContactSection';
import { CodeExportModal } from './components/CodeExportModal';
import { Code2, ArrowUp, Sparkles } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedPackage, setSelectedPackage] = useState<string>('');
  const [showCodeModal, setShowCodeModal] = useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  // Active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      const sections = ['home', 'about', 'what-we-do', 'insight', 'partner', 'rate-card', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackage = (pkgName: string) => {
    setSelectedPackage(pkgName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111111] font-['Plus_Jakarta_Sans',sans-serif] flex flex-col lg:flex-row">
      {/* Left Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCodeViewer={() => setShowCodeModal(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 flex flex-col pt-16 lg:pt-0">
        <HeroSection />
        <WhatWeDoSection />
        <ReachStatsSection />
        <MediaPartnersSection />
        <RateCardSection onSelectPackage={handleSelectPackage} />
        <ContactSection
          selectedPackage={selectedPackage}
          onClearPackage={() => setSelectedPackage('')}
        />

        {/* Global Footer in Main Body for Mobile & Desktop */}
        <footer className="bg-[#0E0E12] text-neutral-400 py-8 px-6 lg:px-12 border-t border-neutral-800 text-xs">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white">asakusa<span className="text-[#D0101B]">media</span></span>
              <span className="text-neutral-600">|</span>
              <span>Company Profile & Media Kit 2025</span>
            </div>
            <div className="text-neutral-500 text-[11px]">
              Budaya Populer • Anime • Manga • Gaming • Event Coverage
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Action Button for View / Export Standalone Code */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {showBackToTop && (
          <button
            onClick={handleScrollToTop}
            className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-neutral-800 border border-neutral-300 shadow-lg flex items-center justify-center transition-all hover:-translate-y-0.5"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        <button
          id="btn-open-code-modal"
          onClick={() => setShowCodeModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#0E0E12] hover:bg-black text-white text-xs font-bold rounded-full shadow-xl border border-neutral-700 hover:border-[#D0101B] transition-all hover:scale-105 group"
        >
          <Code2 className="w-4 h-4 text-[#D0101B] group-hover:rotate-12 transition-transform" />
          <span>Lihat / Salin Kode HTML</span>
        </button>
      </div>

      {/* Standalone Code Modal */}
      <CodeExportModal
        isOpen={showCodeModal}
        onClose={() => setShowCodeModal(false)}
      />
    </div>
  );
}
