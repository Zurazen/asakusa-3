import React from 'react';
import { Newspaper, Mic, MessageSquare, Star } from 'lucide-react';
import { WHAT_WE_DO_SERVICES, COMPANY_INFO, ASSETS } from '../data/contentData';

export const WhatWeDoSection: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    const iconClass = "w-6 h-6 text-[#D0101B]";
    switch (iconName) {
      case 'newspaper':
        return <Newspaper className={iconClass} strokeWidth={1.75} />;
      case 'mic':
        return <Mic className={iconClass} strokeWidth={1.75} />;
      case 'message-square':
        return <MessageSquare className={iconClass} strokeWidth={1.75} />;
      case 'star':
        return <Star className={iconClass} strokeWidth={1.75} />;
      default:
        return <Star className={iconClass} strokeWidth={1.75} />;
    }
  };

  return (
    <section id="what-we-do" className="bg-[#FAF9F6]/60 py-16 px-6 lg:px-12 border-b border-neutral-200/80">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: What We Do */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                What <span className="text-[#D0101B]">we do</span>
              </h2>
              <div className="w-8 h-1 bg-[#D0101B] mt-2 rounded-full" />
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {WHAT_WE_DO_SERVICES.map((service) => (
                <div
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className="bg-white p-5 rounded-xl border border-neutral-200/70 shadow-xs hover:shadow-md hover:border-[#D0101B]/40 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-red-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <h3 className="font-bold text-sm text-neutral-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[11px] leading-relaxed text-neutral-600">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Why We Do This */}
          <div id="about" className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  Why <span className="text-[#D0101B]">we do this?</span>
                </h2>
                <div className="w-8 h-1 bg-[#D0101B] mt-2 rounded-full" />
              </div>

              <div className="space-y-3 text-neutral-700 text-xs sm:text-sm leading-relaxed">
                <p>
                  {COMPANY_INFO.whyWeDoParagraphs[0]}
                </p>
                <p>
                  {COMPANY_INFO.whyWeDoParagraphs[1]}
                </p>
              </div>
            </div>

            {/* Torii Artwork with Red Sun Disc */}
            <div className="relative pt-4 flex justify-end">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden bg-white border border-neutral-200/80 shadow-md">
                <img
                  src={ASSETS.toriiArt}
                  alt="Japanese Torii Gate and Sun Graphic"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
