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
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0E0E10]/95 backdrop-blur-md z-50 flex items-center justify-between px-5 border-b border-neutral-800 text-white">
        <a href="#home" className="flex items-center gap-2" onClick={(e) => handleLinkClick('home', e)}>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1">
              asakusa<span className="text-[#D0101B]"> media</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#D0101B] mb-1"></span>
            </span>
          </div>
        </a>
        <div className="flex items-center gap-2">
          {onOpenCodeViewer && (
            <button
              onClick={onOpenCodeViewer}
              className="px-2.5 py-1 text-xs font-semibold bg-[#D0101B] text-white rounded hover:bg-[#B50D17] transition-colors"
            >
              Get Code
            </button>
          )}
          <button
            id="mobile-nav-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-neutral-300 hover:text-white rounded focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        id="main-sidebar"
        className={`fixed top-0 left-0 bottom-0 z-40 w-64 bg-[#0A0A0C] text-white flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-neutral-900 overflow-hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Background Pagoda Graphic Overlay with Dark Vignette */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <img
            src={ASSETS.sidebarBg}
            alt="Asakusa Pagoda Night Street"
            className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity brightness-75 contrast-125 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C] via-[#0A0A0C]/85 to-[#0A0A0C]/95" />
          <div className="absolute inset-0 bg-radial from-transparent via-[#0A0A0C]/40 to-[#0A0A0C]" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col h-full justify-between">
          {/* Top: Logo & Nav */}
          <div>
            {/* Brand Logo */}
            <div className="pt-7 pb-6 px-6 border-b border-neutral-800/60">
              <a
                href="#home"
                onClick={(e) => handleLinkClick('home', e)}
                className="group block"
              >
                <div className="flex items-center gap-1.5">
                  <div className="flex flex-col">
                    <span className="font-extrabold text-2xl tracking-tighter text-white group-hover:text-neutral-200 transition-colors flex items-center">
                      asakusa
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D0101B] inline-block ml-0.5 mt-[-10px]" />
                    </span>
                    <span className="font-black text-2xl tracking-tight text-[#D0101B] mt-[-6px]">
                      media
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Navigation Menu */}
            <nav className="py-4 px-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    href={item.href}
                    onClick={(e) => handleLinkClick(item.id, e)}
                    className={`flex items-center gap-3.5 px-4 py-2.5 rounded-md text-xs font-bold tracking-wider transition-all duration-200 uppercase ${
                      isActive
                        ? 'bg-[#8F0E16] text-white shadow-lg shadow-[#8F0E16]/30 font-extrabold translate-x-1'
                        : 'text-neutral-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className={isActive ? 'text-white' : 'text-neutral-500'}>
                      {getIcon(item.iconName)}
                    </span>
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Bottom: Contact Snippet & Socials */}
          <div className="p-5 border-t border-neutral-800/80 bg-[#0A0A0C]/70 backdrop-blur-md space-y-4">
            <div className="space-y-2.5 text-[11px] text-neutral-300">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#D0101B] transition-colors truncate group"
                title={COMPANY_INFO.email}
              >
                <Mail className="w-3.5 h-3.5 text-[#D0101B] shrink-0" />
                <span className="truncate">{COMPANY_INFO.email}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneClean}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-[#D0101B] transition-colors group"
              >
                <Phone className="w-3.5 h-3.5 text-[#D0101B] shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-2.5 text-neutral-400">
                <MapPin className="w-3.5 h-3.5 text-[#D0101B] shrink-0 mt-0.5" />
                <span className="leading-tight text-[10px]">
                  {COMPANY_INFO.address}
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center justify-between border-t border-neutral-800/50">
              <div className="flex items-center gap-3 text-neutral-400">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="X (Twitter)"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="TikTok"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68a6.34 6.34 0 0 0 10.86 4.43 6.27 6.27 0 0 0 1.95-4.54V8.41a8.31 8.31 0 0 0 4.78 1.52V6.69z"/>
                  </svg>
                </a>
              </div>
              <span className="text-[9px] text-neutral-500 font-mono">
                © 2025
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
