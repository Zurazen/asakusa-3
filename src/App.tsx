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
    <div className="min-h-screen bg-[#08090a] text-white font-['Plus_Jakarta_Sans',sans-serif] flex flex-col lg:flex-row selection:bg-[#D0101B] selection:text-white">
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
        <footer className="bg-[#08090a] text-gray-400 py-10 px-6 lg:px-12 border-t border-[#2d3139] text-xs">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#D0101B] animate-pulse"></div>
              <span className="font-extrabold text-white text-sm">asakusa<span className="text-[#D0101B]">media</span></span>
              <span className="text-gray-600">|</span>
              <span className="text-gray-400">Company Profile & Media Kit 2025</span>
            </div>
            <div className="text-gray-500 text-[11px] font-medium">
              Budaya Populer • Anime • Manga • Gaming • Event Coverage
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Action Button for View / Export Standalone Code */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        {showBackToTop && (
          <button
            onClick={handleScrollToTop}
            className="w-10 h-10 rounded-full bg-[#121418] hover:bg-[#1c1f26] text-white border border-[#2d3139] shadow-xl flex items-center justify-center transition-all hover:-translate-y-0.5 hover:border-gray-500"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 text-gray-300" />
          </button>
        )}

        <button
          id="btn-open-code-modal"
          onClick={() => setShowCodeModal(true)}
          className="flex items-center gap-2.5 px-5 py-2.5 bg-[#121418] hover:bg-[#1c1f26] text-white text-xs font-bold rounded-full shadow-2xl border border-[#2d3139] hover:border-[#D0101B] transition-all hover:scale-105 group"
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
