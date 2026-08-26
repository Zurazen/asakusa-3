import React from 'react';
import { Eye, Users, FileText, Heart } from 'lucide-react';
import { STATS } from '../data/contentData';

export const ReachStatsSection: React.FC = () => {
  const getStatIcon = (iconName: string) => {
    const iconClass = "w-6 h-6 text-[#D0101B]";
    switch (iconName) {
      case 'eye': return <Eye className={iconClass} strokeWidth={1.8} />;
      case 'users': return <Users className={iconClass} strokeWidth={1.8} />;
      case 'file-text': return <FileText className={iconClass} strokeWidth={1.8} />;
      case 'heart': return <Heart className={iconClass} strokeWidth={1.8} />;
      default: return <Eye className={iconClass} strokeWidth={1.8} />;
    }
  };

  return (
    <section
      id="insight"
      className="relative bg-[#0E0E12] text-white py-16 px-6 lg:px-12 border-b border-neutral-800 overflow-hidden"
    >
      {/* Background glow and subtle ambient pattern */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#D0101B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="w-8 h-1 bg-[#D0101B] rounded-full" />

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-snug">
              How many <br className="hidden sm:inline" />
              can <span className="text-[#D0101B]">we reach?</span>
            </h2>

            <div className="text-xs font-bold uppercase tracking-wider text-[#D0101B]">
              INSIGHT
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Dengan jangkauan dari media kami, kami yakin Brand dan campaign anda mampu menjangkau pasar yang tepat.
            </p>
          </div>

          {/* Right Stats Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {STATS.map((stat, index) => (
                <div
                  key={index}
                  id={`stat-card-${index}`}
                  className="bg-[#15151B] border border-neutral-800 hover:border-[#D0101B]/60 rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-950/20 group"
                >
                  <div className="mb-3 p-2.5 rounded-full bg-red-950/40 border border-red-900/30 group-hover:scale-110 transition-transform">
                    {getStatIcon(stat.iconName)}
                  </div>

                  <div className="text-2xl sm:text-3xl font-black text-white tracking-tight group-hover:text-red-100">
                    {stat.value}
                  </div>

                  <div className="mt-1 text-[11px] sm:text-xs text-neutral-400 font-medium leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
