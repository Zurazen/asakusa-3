import React from 'react';
import { ASSETS, COMPANY_INFO } from '../data/contentData';
import { ArrowRight, Sparkles } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-[#08090a] py-8 lg:py-12 px-4 sm:px-6 lg:px-12 border-b border-[#2d3139] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main Hero Showcase Bento Card */}
          <div className="lg:col-span-8 bg-gradient-to-br from-[#1c1f26] to-[#121418] border border-[#2d3139] rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
            {/* Background Ambient Glows */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute right-8 top-8 w-44 h-44 border border-white/5 rounded-full pointer-events-none" />
            <div className="absolute right-16 top-16 w-28 h-28 border border-red-500/10 rounded-full pointer-events-none" />

            <div className="relative z-10 space-y-6">
              {/* Pill Badge */}
              <div className="flex items-center gap-2">
                <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3.5 py-1 rounded-full border border-red-500/20 uppercase tracking-widest flex items-center gap-1.5 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D0101B] animate-ping" />
                  Media Kit & Company Profile
                </span>
                <span className="bg-white/5 text-gray-400 text-[10px] font-bold px-3 py-1 rounded-full border border-[#2d3139] uppercase tracking-wider">
                  2025 EDITION
                </span>
              </div>

              {/* Main Headline */}
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  asakusa<span className="text-[#D0101B]">media</span>
                </h1>
                <p className="text-lg sm:text-xl font-bold text-gray-300 mt-2">
                  Creative Media Partner Budaya Populer & Hiburan
                </p>
              </div>

              {/* Paragraphs */}
              <div className="space-y-3 text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                <p>
                  {COMPANY_INFO.aboutParagraphs[0]}
                </p>
                <p>
                  {COMPANY_INFO.aboutParagraphs[1]}
                </p>
              </div>
            </div>

            {/* Quick Action CTA Pill Buttons */}
            <div className="relative z-10 pt-8 flex flex-wrap items-center gap-3">
              <a
                href="#what-we-do"
                className="bg-[#D0101B] hover:bg-[#B50D17] text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg shadow-red-950/40 transition-all hover:scale-105 flex items-center gap-2"
              >
                <span>Jelajahi Layanan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#rate-card"
                className="bg-transparent border border-[#2d3139] text-gray-200 hover:text-white hover:bg-white/5 px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Lihat Rate Card
              </a>
            </div>
          </div>

          {/* Right Brand Emblem & Art Bento Card */}
          <div className="lg:col-span-4 bg-[#121418] border border-[#2d3139] rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center text-center relative overflow-hidden">
            {/* Top Status */}
            <div className="w-full flex items-center justify-between">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                VISUAL IDENTITY
              </span>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#D0101B]" />
                <span className="text-[10px] font-mono text-gray-400">TOKYO / JKT</span>
              </div>
            </div>

            {/* Circular Artwork Showcase */}
            <div className="my-6 relative group">
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden border-2 border-[#2d3139] shadow-2xl bg-[#08090a]">
                <img
                  src={ASSETS.heroArt}
                  alt="Asakusa Pagoda with Red Sun Circle"
                  className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-full pointer-events-none" />
              </div>
              <div className="absolute -inset-2 bg-gradient-to-tr from-red-600/20 to-transparent rounded-full blur-xl -z-10" />
            </div>

            {/* Japanese Kanji & Year */}
            <div className="w-full pt-4 border-t border-[#2d3139] flex items-center justify-between">
              <div className="text-left">
                <div className="text-white font-['Shippori_Mincho',serif] font-bold text-base tracking-widest text-[#D0101B]">
                  {COMPANY_INFO.japaneseName}
                </div>
                <div className="text-[10px] text-gray-500 font-medium">
                  POP-CULTURE MEDIA
                </div>
              </div>
              <div className="px-3 py-1 bg-[#1c1f26] border border-[#2d3139] rounded-full text-[11px] font-mono font-bold text-gray-300">
                EST. 2020
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
