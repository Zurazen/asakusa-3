import React, { useState } from 'react';
import { Check, Sparkles, HelpCircle } from 'lucide-react';
import { RATE_PACKAGES, INSTAGRAM_RATES, STORY_RATES, ASSETS } from '../data/contentData';

interface RateCardSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export const RateCardSection: React.FC<RateCardSectionProps> = ({ onSelectPackage }) => {
  const [activeTab, setActiveTab] = useState<'PACKAGES' | 'INSTAGRAM' | 'STORY'>('PACKAGES');

  return (
    <section id="rate-card" className="bg-[#FAF9F6] py-16 px-6 lg:px-12 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header & Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
              Our <span className="text-[#D0101B]">Rate Card</span>
            </h2>
            <div className="w-8 h-1 bg-[#D0101B] mt-2 rounded-full" />
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-6 border-b border-neutral-300 pb-1">
            <button
              id="tab-packages"
              onClick={() => setActiveTab('PACKAGES')}
              className={`text-xs font-bold uppercase tracking-wider pb-2 relative transition-colors ${
                activeTab === 'PACKAGES'
                  ? 'text-[#D0101B] font-extrabold'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              PACKAGES
              {activeTab === 'PACKAGES' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D0101B]" />
              )}
            </button>

            <button
              id="tab-instagram"
              onClick={() => setActiveTab('INSTAGRAM')}
              className={`text-xs font-bold uppercase tracking-wider pb-2 relative transition-colors ${
                activeTab === 'INSTAGRAM'
                  ? 'text-[#D0101B] font-extrabold'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              INSTAGRAM
              {activeTab === 'INSTAGRAM' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D0101B]" />
              )}
            </button>

            <button
              id="tab-story"
              onClick={() => setActiveTab('STORY')}
              className={`text-xs font-bold uppercase tracking-wider pb-2 relative transition-colors ${
                activeTab === 'STORY'
                  ? 'text-[#D0101B] font-extrabold'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              STORY
              {activeTab === 'STORY' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D0101B]" />
              )}
            </button>
          </div>
        </div>

        {/* Tab 1: Bundled PACKAGES (Mockup Exact Match) */}
        {activeTab === 'PACKAGES' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Pricing Cards */}
            <div className="lg:col-span-9">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
                {RATE_PACKAGES.map((pkg) => {
                  const isSilver = pkg.isPopular;
                  return (
                    <div
                      key={pkg.id}
                      id={`package-${pkg.id}`}
                      className={`relative rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${
                        isSilver
                          ? 'bg-[#B9131C] text-white shadow-xl shadow-red-950/20 md:-translate-y-2 ring-2 ring-red-700'
                          : 'bg-white text-neutral-900 border border-neutral-200/90 shadow-sm hover:shadow-md hover:border-neutral-300'
                      }`}
                    >
                      {isSilver && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-neutral-900 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow">
                          MOST POPULAR
                        </div>
                      )}

                      <div className="space-y-4">
                        {/* Package Name & Price */}
                        <div className="text-center pb-4 border-b border-current/10">
                          <h3
                            className={`font-black text-sm uppercase tracking-wider ${
                              isSilver ? 'text-white' : 'text-neutral-900'
                            }`}
                          >
                            {pkg.name}
                          </h3>
                          <div className="mt-2 flex items-baseline justify-center gap-1">
                            <span className="text-xs font-semibold opacity-80">Rp</span>
                            <span className="text-2xl lg:text-3xl font-black tracking-tight">
                              {pkg.price.replace('Rp ', '')}
                            </span>
                          </div>
                        </div>

                        {/* Features List */}
                        <ul className="space-y-2.5 text-xs py-2">
                          {pkg.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2">
                              <span
                                className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                                  isSilver ? 'bg-white' : 'bg-[#D0101B]'
                                }`}
                              />
                              <span className={isSilver ? 'text-red-50 font-medium' : 'text-neutral-700'}>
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
                          className={`w-full py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                            isSilver
                              ? 'bg-white text-[#B9131C] hover:bg-neutral-100 shadow-md'
                              : 'bg-white border border-neutral-300 text-neutral-800 hover:bg-neutral-50 hover:border-neutral-400'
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

            {/* Right Side Japanese Art Illustration */}
            <div className="lg:col-span-3 hidden lg:flex flex-col items-center justify-center">
              <div className="relative w-48 h-64 rounded-2xl overflow-hidden shadow-lg border border-neutral-200 bg-white">
                <img
                  src={ASSETS.heroArt}
                  alt="Asakusa Aesthetic"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white text-center">
                  <span className="text-[10px] font-bold tracking-widest uppercase bg-black/60 px-2 py-0.5 rounded">
                    Media Kit 2025
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: INSTAGRAM Single Rates */}
        {activeTab === 'INSTAGRAM' && (
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm">
            <h3 className="font-extrabold text-lg text-neutral-900 mb-4">
              Instagram Ala Carte Rate Card
            </h3>
            <div className="divide-y divide-neutral-100">
              {INSTAGRAM_RATES.map((item, idx) => (
                <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-neutral-900">{item.service}</div>
                    <div className="text-xs text-neutral-500">{item.notes}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-black text-sm text-[#D0101B]">{item.price}</span>
                    <button
                      onClick={() => onSelectPackage(`Instagram: ${item.service}`)}
                      className="px-4 py-1.5 text-xs font-bold border border-neutral-300 rounded hover:border-[#D0101B] hover:text-[#D0101B] transition-colors"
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
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm">
            <h3 className="font-extrabold text-lg text-neutral-900 mb-4">
              Instagram Stories Rate Card
            </h3>
            <div className="divide-y divide-neutral-100">
              {STORY_RATES.map((item, idx) => (
                <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-neutral-900">{item.service}</div>
                    <div className="text-xs text-neutral-500">{item.notes}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-black text-sm text-[#D0101B]">{item.price}</span>
                    <button
                      onClick={() => onSelectPackage(`Story: ${item.service}`)}
                      className="px-4 py-1.5 text-xs font-bold border border-neutral-300 rounded hover:border-[#D0101B] hover:text-[#D0101B] transition-colors"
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
