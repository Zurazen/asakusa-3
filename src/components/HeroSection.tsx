import React from 'react';
import { ASSETS, COMPANY_INFO } from '../data/contentData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-white pt-10 pb-16 lg:py-16 px-6 lg:px-12 border-b border-neutral-100 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Art Illustration Circle */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-2xl shadow-red-950/10 border-4 border-white bg-white group">
              <img
                src={ASSETS.heroArt}
                alt="Asakusa Pagoda with Red Sun Circle"
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-full" />
            </div>
          </div>

          {/* Middle Main Content Description */}
          <div className="lg:col-span-7 space-y-5">
            {/* Main Brand Headline */}
            <div>
              <div className="flex items-baseline gap-1">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] flex items-center">
                  asakusa
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D0101B] inline-block ml-1 -mt-4" />
                </h1>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#D0101B] -mt-2">
                media
              </h1>
              <div className="mt-2">
                <span className="inline-block text-lg sm:text-xl font-bold tracking-tight text-[#D0101B]">
                  Company Profile
                </span>
              </div>
            </div>

            {/* Paragraphs */}
            <div className="space-y-3.5 text-neutral-700 text-sm sm:text-base leading-relaxed max-w-xl">
              <p>
                {COMPANY_INFO.aboutParagraphs[0]}
              </p>
              <p>
                {COMPANY_INFO.aboutParagraphs[1]}
              </p>
            </div>

            {/* Quick Action CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#what-we-do"
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D0101B] hover:bg-[#B50D17] rounded shadow-md shadow-red-600/20 transition-all transform hover:-translate-y-0.5"
              >
                Jelajahi Layanan
              </a>
              <a
                href="#rate-card"
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-100 hover:bg-neutral-200 rounded transition-all"
              >
                Lihat Rate Card
              </a>
            </div>
          </div>

          {/* Right Vertical Japanese Calligraphy Column */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-between h-full py-4 text-center select-none">
            {/* Vertical Japanese Kanji */}
            <div className="text-neutral-800 font-['Shippori_Mincho',serif] font-bold text-sm tracking-[0.3em] [writing-mode:vertical-rl] py-2 text-[#991B1B]">
              {COMPANY_INFO.japaneseName}
            </div>

            {/* Red Accent Divider Line */}
            <div className="w-[1.5px] h-16 bg-[#D0101B] my-4" />

            {/* Year 2 0 2 5 */}
            <div className="text-[#D0101B] font-extrabold text-sm tracking-[0.25em] font-mono">
              2 0 2 5
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
