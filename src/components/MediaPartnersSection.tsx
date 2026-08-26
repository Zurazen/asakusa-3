import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ExternalLink } from 'lucide-react';
import { MEDIA_PARTNERS, CONCERT_PARTNERS, BRAND_PARTNERS } from '../data/contentData';
import { ConcertItem } from '../types';
import { ConcertModal } from './ConcertModal';

export const MediaPartnersSection: React.FC = () => {
  const [selectedConcert, setSelectedConcert] = useState<ConcertItem | null>(null);
  const [scrollIndex, setScrollIndex] = useState(0);

  const handlePrev = () => {
    setScrollIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleNext = () => {
    setScrollIndex((prev) => (prev < CONCERT_PARTNERS.length - 1 ? prev + 1 : prev));
  };

  return (
    <section id="partner" className="bg-[#08090a] py-12 sm:py-16 px-4 sm:px-6 lg:px-12 border-b border-[#2d3139]">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. Media Partner Header & Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-4 bg-gradient-to-br from-[#1c1f26] to-[#121418] border border-[#2d3139] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-0.5 rounded-full border border-red-500/20 uppercase tracking-wider">
                FLAGSHIP EVENTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Media <span className="text-[#D0101B]">Partner</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Kami telah dipercayai sebagai official media partner untuk festival dan konvensi budaya pop terbesar di Asia Tenggara :
              </p>
            </div>
            <div className="pt-4 border-t border-[#2d3139] text-[10px] font-mono text-gray-500 uppercase">
              ANNUAL EVENT COVERAGE • 2023-2025
            </div>
          </div>

          {/* 4 Event Partner Bento Badges */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
              {/* Comic Frontier */}
              <div className="bg-[#121418] border border-[#2d3139] rounded-3xl p-6 flex flex-col justify-between hover:border-[#D0101B]/60 hover:bg-[#1c1f26] transition-all group shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">COMIFURO</span>
                  <span className="text-[10px] text-gray-500 font-mono">JAKARTA</span>
                </div>
                <div className="my-3">
                  <div className="font-black text-base sm:text-lg tracking-tight text-white group-hover:text-red-300 transition-colors">
                    COMIC FRONTIER
                  </div>
                  <span className="text-xs text-gray-400">Indonesia's Premier Doujin Market</span>
                </div>
                <div className="text-[10px] text-gray-500 font-medium pt-2 border-t border-[#2d3139]/60">
                  Official Media Partner
                </div>
              </div>

              {/* Indonesia Comic Con */}
              <div className="bg-[#121418] border border-[#2d3139] rounded-3xl p-6 flex flex-col justify-between hover:border-[#D0101B]/60 hover:bg-[#1c1f26] transition-all group shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">POP CULTURE CON</span>
                  <span className="text-[10px] text-gray-500 font-mono">JCC SENAYAN</span>
                </div>
                <div className="my-3">
                  <div className="font-black text-base sm:text-lg tracking-tight text-white group-hover:text-red-300 transition-colors">
                    INDONESIA COMIC CON
                  </div>
                  <span className="text-xs text-gray-400">ReedPop & Panorama Media</span>
                </div>
                <div className="text-[10px] text-gray-500 font-medium pt-2 border-t border-[#2d3139]/60">
                  Official Media Partner
                </div>
              </div>

              {/* Anime Festival Asia AFA ID 23 */}
              <div className="bg-[#121418] border border-[#2d3139] rounded-3xl p-6 flex flex-col justify-between hover:border-[#D0101B]/60 hover:bg-[#1c1f26] transition-all group shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">SOZO ASIA</span>
                  <span className="text-[10px] text-gray-500 font-mono">SOUTHEAST ASIA</span>
                </div>
                <div className="my-3">
                  <div className="font-black text-base sm:text-lg tracking-tight text-white group-hover:text-red-300 transition-colors">
                    AFA • ANIME FESTIVAL ASIA
                  </div>
                  <span className="text-xs text-gray-400">Largest Anime Festival in SEA</span>
                </div>
                <div className="text-[10px] text-gray-500 font-medium pt-2 border-t border-[#2d3139]/60">
                  Official Media Partner
                </div>
              </div>

              {/* Creators Super Fest */}
              <div className="bg-[#121418] border border-[#2d3139] rounded-3xl p-6 flex flex-col justify-between hover:border-[#D0101B]/60 hover:bg-[#1c1f26] transition-all group shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">CREATOR STAGE</span>
                  <span className="text-[10px] text-gray-500 font-mono">ANNUAL EVENT</span>
                </div>
                <div className="my-3">
                  <div className="font-black text-base sm:text-lg tracking-tight text-white group-hover:text-red-300 transition-colors">
                    CREATORS SUPER FEST
                  </div>
                  <span className="text-xs text-gray-400">Cosplay, Anisong & Creators Expo</span>
                </div>
                <div className="text-[10px] text-gray-500 font-medium pt-2 border-t border-[#2d3139]/60">
                  Official Media Partner
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Concert Media Partner Bento Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-0.5 rounded-full border border-red-500/20 uppercase tracking-wider">
                LIVE MUSIC & TOURS
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
                Concert <span className="text-[#D0101B]">Media Partner</span>
              </h3>
            </div>

            {/* Carousel Control Buttons */}
            <div className="flex items-center gap-2">
              <button
                id="concert-prev-btn"
                onClick={handlePrev}
                disabled={scrollIndex === 0}
                className="w-9 h-9 rounded-full bg-[#121418] border border-[#2d3139] flex items-center justify-center text-gray-300 hover:text-white hover:border-[#D0101B] disabled:opacity-30 transition-all cursor-pointer"
                aria-label="Previous concert"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="concert-next-btn"
                onClick={handleNext}
                disabled={scrollIndex >= CONCERT_PARTNERS.length - 1}
                className="w-9 h-9 rounded-full bg-[#121418] border border-[#2d3139] flex items-center justify-center text-gray-300 hover:text-white hover:border-[#D0101B] disabled:opacity-30 transition-all cursor-pointer"
                aria-label="Next concert"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4 Concert Posters Bento Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONCERT_PARTNERS.map((concert) => (
              <div
                key={concert.id}
                id={`concert-card-${concert.id}`}
                onClick={() => setSelectedConcert(concert)}
                className="group relative rounded-3xl overflow-hidden bg-[#121418] cursor-pointer border border-[#2d3139] hover:border-[#D0101B]/80 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/40"
              >
                <div className="aspect-3/4 w-full overflow-hidden relative">
                  <img
                    src={concert.image}
                    alt={`${concert.artist} Live in Jakarta`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-[#08090a]/40 to-transparent" />

                  {/* Concert Info Overlay */}
                  <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                    <div className="flex justify-end">
                      <span className="px-2 py-0.5 text-[8px] font-black uppercase tracking-wider bg-[#D0101B] text-white rounded-full shadow">
                        OFFICIAL PARTNER
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-base font-black tracking-tight text-white group-hover:text-red-300 transition-colors">
                        {concert.artist}
                      </div>
                      <div className="text-xs font-semibold text-gray-300 truncate">
                        {concert.tourName}
                      </div>
                      <div className="text-[10px] text-red-400 font-mono pt-1">
                        {concert.date} • {concert.venue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Those Who Trust In Us (Bento Brand Grid) */}
        <div className="pt-6 border-t border-[#2d3139] space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-0.5 rounded-full border border-red-500/20 uppercase tracking-wider">
                CLIENTS & COLLABORATORS
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
                Those who <span className="text-[#D0101B]">trust in us:</span>
              </h3>
            </div>
            <span className="text-xs font-mono text-gray-500 hidden sm:inline-block">
              12+ GLOBAL ENTERPRISES
            </span>
          </div>

          {/* Clean Bento Logos Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
            {BRAND_PARTNERS.map((brand, idx) => (
              <div
                key={idx}
                id={`brand-${brand.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                className="bg-[#121418] border border-[#2d3139] rounded-2xl p-4 flex flex-col items-center justify-center text-center min-h-[80px] hover:bg-[#1c1f26] hover:border-[#D0101B]/50 transition-all group"
              >
                <span className="font-extrabold text-xs sm:text-sm text-white tracking-tight group-hover:scale-105 transition-transform">
                  {brand.name === 'NETFLIX' && <span className="text-[#E50914] font-black tracking-wider">NETFLIX</span>}
                  {brand.name === 'BANDAI NAMCO' && <span className="font-bold text-white border border-gray-600 px-1.5 py-0.5 text-[9px] rounded">BANDAI NAMCO</span>}
                  {brand.name === 'KODANSHA' && <span className="font-black tracking-widest text-white">KODANSHA</span>}
                  {brand.name === 'UNIQLO' && <span className="bg-[#E50012] text-white px-2 py-0.5 font-black text-xs rounded">UNIQLO</span>}
                  {brand.name === 'TOHO animation' && <span className="font-black text-white">TOHO <span className="text-[10px] font-normal block -mt-1 text-gray-400">animation</span></span>}
                  {brand.name === 'SONY' && <span className="font-serif font-black tracking-widest text-white text-sm">SONY</span>}
                  {brand.name === 'MUSE indonesia' && <span className="text-amber-400 font-extrabold text-xs">MUSE <span className="text-[9px] text-gray-400 block">indonesia</span></span>}
                  {brand.name === 'ANIPLUS' && <span className="text-orange-400 font-black text-xs">ANIPLUS</span>}
                  {brand.name === 'MI' && <span className="bg-[#FF6900] text-white px-2 py-0.5 rounded font-black text-xs">mi</span>}
                  {brand.name === 'WB' && <span className="border-2 border-cyan-400 text-cyan-400 rounded-full w-7 h-7 flex items-center justify-center font-black text-xs">WB</span>}
                  {brand.name === 'HOYOVERSE' && <span className="text-white font-black text-[11px] tracking-wide">H<span className="text-cyan-400">O</span>YOVERSE</span>}
                  {brand.name === 'SEGA' && <span className="text-blue-400 font-black tracking-wider text-sm">SEGA</span>}
                </span>
                <span className="text-[9px] text-gray-500 mt-1.5 font-medium">
                  {brand.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Concert Detail Lightbox Modal */}
      <ConcertModal concert={selectedConcert} onClose={() => setSelectedConcert(null)} />
    </section>
  );
};
