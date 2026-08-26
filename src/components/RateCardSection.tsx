import React, { useState } from 'react';
import { Check, Sparkles, HelpCircle } from 'lucide-react';
import { RATE_PACKAGES, INSTAGRAM_RATES, STORY_RATES, ASSETS } from '../data/contentData';

interface RateCardSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export const RateCardSection: React.FC<RateCardSectionProps> = ({ onSelectPackage }) => {
  const [activeTab, setActiveTab] = useState<'PACKAGES' | 'INSTAGRAM' | 'STORY'>('PACKAGES');

  return (
    <section id="rate-card" className="bg-[#08090a] py-12 sm:py-16 px-4 sm:px-6 lg:px-12 border-b border-[#2d3139]">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header & Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-0.5 rounded-full border border-red-500/20 uppercase tracking-wider">
                TRANSPARENT PRICING
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Our <span className="text-[#D0101B]">Rate Card</span>
            </h2>
          </div>

          {/* Bento Navigation Pills */}
          <div className="bg-[#121418] border border-[#2d3139] rounded-full p-1.5 flex items-center gap-1 self-start sm:self-auto shadow-inner">
            <button
              id="tab-packages"
              onClick={() => setActiveTab('PACKAGES')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'PACKAGES'
                  ? 'bg-[#D0101B] text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              PACKAGES
            </button>

            <button
              id="tab-instagram"
              onClick={() => setActiveTab('INSTAGRAM')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'INSTAGRAM'
                  ? 'bg-[#D0101B] text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              INSTAGRAM
            </button>

            <button
              id="tab-story"
              onClick={() => setActiveTab('STORY')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'STORY'
                  ? 'bg-[#D0101B] text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              STORY
            </button>
          </div>
        </div>

        {/* Tab 1: Bundled PACKAGES */}
        {activeTab === 'PACKAGES' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Pricing Cards Grid */}
            <div className="lg:col-span-9">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
                {RATE_PACKAGES.map((pkg) => {
                  const isSilver = pkg.isPopular;
                  return (
                    <div
                      key={pkg.id}
                      id={`package-${pkg.id}`}
                      className={`relative rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between border ${
                        isSilver
                          ? 'bg-gradient-to-b from-[#8B0000] to-[#450005] text-white border-red-500/60 shadow-xl shadow-red-950/40 md:-translate-y-1'
                          : 'bg-[#121418] text-white border-[#2d3139] hover:border-[#D0101B]/50 hover:bg-[#1c1f26]'
                      }`}
                    >
                      {isSilver && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-[#D0101B] text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg border border-red-200">
                          RECOMMENDED
                        </div>
                      )}

                      <div className="space-y-4">
                        {/* Package Name & Price */}
                        <div className="text-center pb-4 border-b border-white/10">
                          <h3 className="font-extrabold text-sm uppercase tracking-wider text-white">
                            {pkg.name}
                          </h3>
                          <div className="mt-2 flex items-baseline justify-center gap-1">
                            <span className="text-xs font-semibold text-gray-400">Rp</span>
                            <span className="text-2xl lg:text-3xl font-black tracking-tight text-white">
                              {pkg.price.replace('Rp ', '')}
                            </span>
                          </div>
                        </div>

                        {/* Features List */}
                        <ul className="space-y-2.5 text-xs py-2">
                          {pkg.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2.5">
                              <span
                                className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                                  isSilver ? 'bg-white' : 'bg-[#D0101B]'
                                }`}
                              />
                              <span className={isSilver ? 'text-red-100 font-medium' : 'text-gray-300'}>
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Button */}
                      <div className="pt-6">
                        <button
                          id={`btn-select-${pkg.id}`}
                          onClick={() => onSelectPackage(pkg.name)}
                          className={`w-full py-3 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                            isSilver
                              ? 'bg-white text-[#D0101B] hover:bg-gray-100 shadow-md'
                              : 'bg-transparent border border-[#2d3139] text-gray-200 hover:border-[#D0101B] hover:text-white hover:bg-white/5'
                          }`}
                        >
                          PILIH PAKET
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side Japanese Art Bento Card */}
            <div className="lg:col-span-3 hidden lg:flex flex-col items-center justify-between bg-[#121418] border border-[#2d3139] rounded-3xl p-6 text-center relative overflow-hidden">
              <div className="space-y-2 relative z-10">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  SPECIAL CUSTOM
                </span>
                <h4 className="text-white font-bold text-sm">Need a Custom Campaign?</h4>
                <p className="text-xs text-gray-400">
                  Konsultasikan kebutuhan aktivasi brand khusus anda bersama tim kami.
                </p>
              </div>

              <div className="relative w-36 h-48 rounded-2xl overflow-hidden shadow-lg border border-[#2d3139] bg-[#08090a] my-4 group">
                <img
                  src={ASSETS.heroArt}
                  alt="Asakusa Aesthetic"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 text-white text-center">
                  <span className="text-[9px] font-bold tracking-widest uppercase bg-[#D0101B]/80 px-2 py-0.5 rounded-full">
                    2025 RATES
                  </span>
                </div>
              </div>

              <a
                href="#contact"
                className="w-full py-2.5 rounded-full bg-[#1c1f26] border border-[#2d3139] text-xs font-bold text-gray-300 hover:text-white hover:border-[#D0101B] transition-all text-center block"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        )}

        {/* Tab 2: INSTAGRAM Single Rates */}
        {activeTab === 'INSTAGRAM' && (
          <div className="bg-[#121418] rounded-3xl border border-[#2d3139] p-6 sm:p-8 shadow-sm">
            <h3 className="font-extrabold text-lg text-white mb-4 flex items-center justify-between">
              <span>Instagram Ala Carte Rate Card</span>
              <span className="text-xs font-mono text-gray-500">FEED / REELS / CAROUSEL</span>
            </h3>
            <div className="divide-y divide-[#2d3139]">
              {INSTAGRAM_RATES.map((item, idx) => (
                <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-white">{item.service}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{item.notes}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-black text-sm text-red-400 font-mono">{item.price}</span>
                    <button
                      onClick={() => onSelectPackage(`Instagram: ${item.service}`)}
                      className="px-5 py-2 text-xs font-bold rounded-full border border-[#2d3139] text-gray-300 hover:border-[#D0101B] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      Pilih
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: STORY Single Rates */}
        {activeTab === 'STORY' && (
          <div className="bg-[#121418] rounded-3xl border border-[#2d3139] p-6 sm:p-8 shadow-sm">
            <h3 className="font-extrabold text-lg text-white mb-4 flex items-center justify-between">
              <span>Instagram Stories Rate Card</span>
              <span className="text-xs font-mono text-gray-500">24H EXPOSURE</span>
            </h3>
            <div className="divide-y divide-[#2d3139]">
              {STORY_RATES.map((item, idx) => (
                <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-white">{item.service}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{item.notes}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-black text-sm text-red-400 font-mono">{item.price}</span>
                    <button
                      onClick={() => onSelectPackage(`Story: ${item.service}`)}
                      className="px-5 py-2 text-xs font-bold rounded-full border border-[#2d3139] text-gray-300 hover:border-[#D0101B] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      Pilih
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
