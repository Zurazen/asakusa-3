import React, { useState, useEffect } from 'react';
import {
  Home,
  Info,
  Briefcase,
  PieChart,
  Users,
  CreditCard,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Youtube,
  Menu,
  X
} from 'lucide-react';
import { NAV_ITEMS, COMPANY_INFO, ASSETS } from '../data/contentData';

interface SidebarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCodeViewer?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate, onOpenCodeViewer }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const getIcon = (name: string) => {
    const iconProps = { className: 'w-4 h-4' };
    switch (name) {
      case 'home': return <Home {...iconProps} />;
      case 'info': return <Info {...iconProps} />;
      case 'briefcase': return <Briefcase {...iconProps} />;
      case 'pie-chart': return <PieChart {...iconProps} />;
      case 'users': return <Users {...iconProps} />;
      case 'credit-card': return <CreditCard {...iconProps} />;
      case 'phone': return <Phone {...iconProps} />;
      default: return <Home {...iconProps} />;
    }
  };

  const handleLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Top Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#08090a]/95 backdrop-blur-md z-50 flex items-center justify-between px-5 border-b border-[#2d3139] text-white">
        <a href="#home" className="flex items-center gap-2" onClick={(e) => handleLinkClick('home', e)}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#D0101B] rounded-lg flex items-center justify-center font-black text-xs">
              A
            </div>
            <span className="font-extrabold text-base tracking-tight text-white flex items-center">
              asakusa<span className="text-[#D0101B]">media</span>
            </span>
          </div>
        </a>
        <div className="flex items-center gap-2">
          {onOpenCodeViewer && (
            <button
              onClick={onOpenCodeViewer}
              className="px-3 py-1.5 text-xs font-bold bg-[#D0101B] text-white rounded-full hover:bg-[#B50D17] transition-colors"
            >
              Get Code
            </button>
          )}
          <button
            id="mobile-nav-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-gray-300 hover:text-white rounded-lg hover:bg-[#121418] border border-transparent hover:border-[#2d3139] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        id="main-sidebar"
        className={`fixed top-0 left-0 bottom-0 z-40 w-64 bg-[#08090a] text-white flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-[#2d3139] overflow-hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Background Pagoda Graphic Overlay with Dark Vignette */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <img
            src={ASSETS.sidebarBg}
            alt="Asakusa Pagoda Night Street"
            className="w-full h-full object-cover object-center opacity-20 mix-blend-luminosity brightness-75 contrast-125 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08090a] via-[#08090a]/90 to-[#08090a]" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col h-full justify-between">
          {/* Top: Logo & Nav */}
          <div>
            {/* Brand Logo Bento Card */}
            <div className="pt-6 pb-5 px-5 border-b border-[#2d3139]">
              <a
                href="#home"
                onClick={(e) => handleLinkClick('home', e)}
                className="group block"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-gradient-to-br from-[#D0101B] to-red-800 rounded-xl flex items-center justify-center text-white font-black text-base shadow-lg shadow-red-900/30">
                    浅
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-lg tracking-tight text-white flex items-center leading-tight">
                      asakusa<span className="text-[#D0101B]">media</span>
                    </span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-0.5">
                      Creative Studio 2025
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Navigation Menu */}
            <nav className="py-4 px-3 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    href={item.href}
                    onClick={(e) => handleLinkClick(item.id, e)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all duration-200 uppercase border ${
                      isActive
                        ? 'bg-[#121418] border-[#D0101B]/60 text-white shadow-lg shadow-red-950/20 font-extrabold'
                        : 'border-transparent text-gray-400 hover:text-white hover:bg-[#121418] hover:border-[#2d3139]'
                    }`}
                  >
                    <span className={`p-1 rounded-lg ${isActive ? 'text-[#D0101B] bg-red-500/10' : 'text-gray-500'}`}>
                      {getIcon(item.iconName)}
                    </span>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#D0101B]"></span>
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Bottom: Contact Snippet & Socials Bento Card */}
          <div className="p-4 m-3 rounded-2xl border border-[#2d3139] bg-[#121418]/90 backdrop-blur-md space-y-3">
            <div className="space-y-2 text-[11px] text-gray-300">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#D0101B] transition-colors truncate group"
                title={COMPANY_INFO.email}
              >
                <div className="w-5 h-5 rounded-md bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <Mail className="w-3 h-3 text-[#D0101B]" />
                </div>
                <span className="truncate">{COMPANY_INFO.email}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneClean}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-[#D0101B] transition-colors group"
              >
                <div className="w-5 h-5 rounded-md bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <Phone className="w-3 h-3 text-[#D0101B]" />
                </div>
                <span>{COMPANY_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-2.5 text-gray-400">
                <div className="w-5 h-5 rounded-md bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#D0101B]" />
                </div>
                <span className="leading-tight text-[10px]">
                  {COMPANY_INFO.address}
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center justify-between border-t border-[#2d3139]">
              <div className="flex items-center gap-2.5 text-gray-400">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors p-1 hover:bg-[#1c1f26] rounded-md"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors p-1 hover:bg-[#1c1f26] rounded-md"
                  aria-label="X (Twitter)"
                >
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors p-1 hover:bg-[#1c1f26] rounded-md"
                  aria-label="YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors p-1 hover:bg-[#1c1f26] rounded-md"
                  aria-label="TikTok"
                >
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68a6.34 6.34 0 0 0 10.86 4.43 6.27 6.27 0 0 0 1.95-4.54V8.41a8.31 8.31 0 0 0 4.78 1.52V6.69z"/>
                  </svg>
                </a>
              </div>
              <span className="text-[9px] text-gray-500 font-mono">
                © 2025
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
