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
    <section id="partner" className="bg-white py-16 px-6 lg:px-12 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* 1. Media Partner Header & Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
              Media <span className="text-[#D0101B]">Partner</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Kami telah dipercayai sebagai media partner untuk beberapa event, diantara lainnya :
            </p>
          </div>

          {/* 4 Event Partner Badges */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {/* Comic Frontier */}
              <div className="bg-[#F8F8FA] border border-neutral-200/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[100px] text-center hover:border-[#D0101B] hover:bg-white hover:shadow-md transition-all group">
                <div className="font-black text-xs sm:text-sm tracking-tighter text-neutral-900 leading-tight">
                  <span className="text-[#D0101B] block text-[11px] font-extrabold">COMIC</span>
                  FRONTIER
                </div>
                <span className="text-[9px] text-neutral-500 mt-1 font-semibold">Comifuro Indonesia</span>
              </div>

              {/* Indonesia Comic Con */}
              <div className="bg-[#F8F8FA] border border-neutral-200/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[100px] text-center hover:border-[#D0101B] hover:bg-white hover:shadow-md transition-all group">
                <div className="font-extrabold text-xs sm:text-sm tracking-tight text-[#E11D48] leading-tight">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-black block">
                    INDONESIA
                  </span>
                  <span className="text-neutral-900 text-xs font-black">COMIC CON</span>
                </div>
                <span className="text-[9px] text-neutral-500 mt-1 font-semibold">ReedPop / Panorama</span>
              </div>

              {/* Anime Festival Asia AFA ID 23 */}
              <div className="bg-[#F8F8FA] border border-neutral-200/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[100px] text-center hover:border-[#D0101B] hover:bg-white hover:shadow-md transition-all group">
                <div className="font-black text-xs sm:text-sm tracking-tight text-neutral-900 leading-tight flex items-center gap-1">
                  <span className="text-[#D0101B] text-base font-black">AFA</span>
                  <span className="bg-red-600 text-white text-[9px] font-bold px-1 py-0.5 rounded">ID23</span>
                </div>
                <span className="text-[9px] text-neutral-600 mt-1 font-bold">ANIME FESTIVAL ASIA</span>
              </div>

              {/* Creators Super Fest */}
              <div className="bg-[#F8F8FA] border border-neutral-200/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[100px] text-center hover:border-[#D0101B] hover:bg-white hover:shadow-md transition-all group">
                <div className="font-black text-xs tracking-tighter text-neutral-900 leading-tight">
                  CREATORS
                  <span className="block text-[#D0101B] text-xs font-extrabold">SUPER FEST</span>
                </div>
                <span className="text-[9px] text-neutral-500 mt-1 font-semibold">SOZO Anime Stage</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Concert Media Partner Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
              Concert <span className="text-[#D0101B]">Media Partner</span>
            </h3>

            {/* Carousel Control Buttons */}
            <div className="flex items-center gap-2">
              <button
                id="concert-prev-btn"
                onClick={handlePrev}
                disabled={scrollIndex === 0}
                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:bg-[#D0101B] hover:text-white hover:border-[#D0101B] disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-neutral-700 transition-colors"
                aria-label="Previous concert"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="concert-next-btn"
                onClick={handleNext}
                disabled={scrollIndex >= CONCERT_PARTNERS.length - 1}
                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:bg-[#D0101B] hover:text-white hover:border-[#D0101B] disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-neutral-700 transition-colors"
                aria-label="Next concert"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4 Concert Posters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CONCERT_PARTNERS.map((concert) => (
              <div
                key={concert.id}
                id={`concert-card-${concert.id}`}
                onClick={() => setSelectedConcert(concert)}
                className="group relative rounded-xl overflow-hidden shadow-md bg-neutral-900 cursor-pointer border border-neutral-800 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-red-950/20"
              >
                <div className="aspect-3/4 w-full overflow-hidden relative">
                  <img
                    src={concert.image}
                    alt={`${concert.artist} Live in Jakarta`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                  {/* Concert Info Overlay */}
                  <div className="absolute inset-0 p-3 flex flex-col justify-between text-white">
                    <div className="flex justify-end">
                      <span className="px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider bg-[#D0101B] text-white rounded">
                        OFFICIAL
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <div className="text-xs sm:text-sm font-black tracking-tight text-white group-hover:text-red-300 transition-colors">
                        {concert.artist}
                      </div>
                      <div className="text-[10px] font-semibold text-neutral-300 truncate">
                        {concert.tourName}
                      </div>
                      <div className="text-[9px] text-red-400 font-mono pt-1">
                        {concert.date} • {concert.venue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Those Who Trust In Us (Brand Grid) */}
        <div className="pt-6 border-t border-neutral-200/80 space-y-6">
          <div className="flex items-center gap-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
              Those who <span className="text-[#D0101B]">trust in us:</span>
            </h3>
          </div>

          {/* Clean Vector Logos Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4">
            {BRAND_PARTNERS.map((brand, idx) => (
              <div
                key={idx}
                id={`brand-${brand.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                className="bg-[#FAFAFB] border border-neutral-200 rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center text-center min-h-[72px] hover:bg-white hover:border-[#D0101B]/50 hover:shadow-xs transition-all"
              >
                <span className="font-extrabold text-xs sm:text-sm text-neutral-800 tracking-tight">
                  {brand.name === 'NETFLIX' && <span className="text-[#E50914] font-black tracking-wider">NETFLIX</span>}
                  {brand.name === 'BANDAI NAMCO' && <span className="font-bold text-neutral-900 border border-neutral-900 px-1 py-0.5 text-[10px]">BANDAI NAMCO</span>}
                  {brand.name === 'KODANSHA' && <span className="font-black tracking-widest text-neutral-900">KODANSHA</span>}
                  {brand.name === 'UNIQLO' && <span className="bg-[#E50012] text-white px-1.5 py-0.5 font-black text-xs">UNIQLO</span>}
                  {brand.name === 'TOHO animation' && <span className="font-black text-neutral-900">TOHO <span className="text-[10px] font-normal block -mt-1 text-neutral-600">animation</span></span>}
                  {brand.name === 'SONY' && <span className="font-serif font-black tracking-widest text-neutral-900 text-sm">SONY</span>}
                  {brand.name === 'MUSE indonesia' && <span className="text-amber-700 font-extrabold text-xs">MUSE <span className="text-[9px] text-neutral-500 block">indonesia</span></span>}
                  {brand.name === 'ANIPLUS' && <span className="text-orange-600 font-black text-xs">ANIPLUS</span>}
                  {brand.name === 'MI' && <span className="bg-[#FF6900] text-white px-2 py-1 rounded font-black text-xs">mi</span>}
                  {brand.name === 'WB' && <span className="border-2 border-blue-900 text-blue-900 rounded-full w-7 h-7 flex items-center justify-center font-black text-xs">WB</span>}
                  {brand.name === 'HOYOVERSE' && <span className="text-neutral-900 font-black text-[11px] tracking-wide">H<span className="text-cyan-600">O</span>YOVERSE</span>}
                  {brand.name === 'SEGA' && <span className="text-blue-700 font-black tracking-wider text-sm">SEGA</span>}
                </span>
                <span className="text-[9px] text-neutral-500 mt-1 font-medium hidden sm:block">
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
