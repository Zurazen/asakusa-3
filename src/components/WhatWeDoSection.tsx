import React from 'react';
import { Newspaper, Mic, MessageSquare, Star, Sparkles } from 'lucide-react';
import { WHAT_WE_DO_SERVICES, COMPANY_INFO, ASSETS } from '../data/contentData';

export const WhatWeDoSection: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    const iconClass = "w-5 h-5 text-[#D0101B]";
    switch (iconName) {
      case 'newspaper':
        return <Newspaper className={iconClass} strokeWidth={2} />;
      case 'mic':
        return <Mic className={iconClass} strokeWidth={2} />;
      case 'message-square':
        return <MessageSquare className={iconClass} strokeWidth={2} />;
      case 'star':
        return <Star className={iconClass} strokeWidth={2} />;
      default:
        return <Star className={iconClass} strokeWidth={2} />;
    }
  };

  return (
    <section id="what-we-do" className="bg-[#08090a] py-12 sm:py-16 px-4 sm:px-6 lg:px-12 border-b border-[#2d3139]">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: What We Do (Bento Card Container) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-0.5 rounded-full border border-red-500/20 uppercase tracking-wider">
                  CORE CAPABILITIES
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                What <span className="text-[#D0101B]">we do</span>
              </h2>
            </div>

            {/* 4 Bento Service Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {WHAT_WE_DO_SERVICES.map((service) => (
                <div
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className="bg-[#121418] hover:bg-[#1c1f26] p-6 rounded-3xl border border-[#2d3139] hover:border-[#D0101B]/60 transition-all duration-300 flex flex-col justify-between group shadow-sm"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <h3 className="font-bold text-sm text-white mb-2 group-hover:text-red-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-gray-400">
                      {service.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-2 border-t border-[#2d3139]/60 flex items-center justify-between text-[10px] text-gray-500 uppercase tracking-wider">
                    <span>ACTIVE SERVICE</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D0101B]"></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Why We Do This (Showcase Bento Card) */}
          <div
            id="about"
            className="lg:col-span-5 bg-gradient-to-br from-[#1c1f26] to-[#121418] border border-[#2d3139] rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-0.5 rounded-full border border-red-500/20 uppercase tracking-wider">
                  MISSION & VALUES
                </span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                  ASAKUSA PHILOSOPHY
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Why <span className="text-[#D0101B]">we do this?</span>
              </h2>

              <div className="space-y-3.5 text-gray-400 text-xs sm:text-sm leading-relaxed">
                <p>
                  {COMPANY_INFO.whyWeDoParagraphs[0]}
                </p>
                <p>
                  {COMPANY_INFO.whyWeDoParagraphs[1]}
                </p>
              </div>
            </div>

            {/* Torii Artwork Bento Frame */}
            <div className="relative pt-6 flex items-center gap-4 border-t border-[#2d3139] mt-6">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#08090a] border border-[#2d3139] shrink-0 shadow-lg">
                <img
                  src={ASSETS.toriiArt}
                  alt="Japanese Torii Gate and Sun Graphic"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white leading-tight">
                  Kualitas & Integritas Konten
                </h4>
                <p className="text-xs text-gray-400 mt-1 leading-snug">
                  Membangun ekosistem media budaya populer terpercaya di Indonesia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
