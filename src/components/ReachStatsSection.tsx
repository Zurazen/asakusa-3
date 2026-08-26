import React from 'react';
import { Eye, Users, FileText, Heart, TrendingUp } from 'lucide-react';
import { STATS } from '../data/contentData';

export const ReachStatsSection: React.FC = () => {
  const getStatIcon = (iconName: string) => {
    const iconClass = "w-5 h-5 text-[#D0101B]";
    switch (iconName) {
      case 'eye': return <Eye className={iconClass} strokeWidth={2} />;
      case 'users': return <Users className={iconClass} strokeWidth={2} />;
      case 'file-text': return <FileText className={iconClass} strokeWidth={2} />;
      case 'heart': return <Heart className={iconClass} strokeWidth={2} />;
      default: return <Eye className={iconClass} strokeWidth={2} />;
    }
  };

  const getProgressPercentage = (index: number) => {
    switch (index) {
      case 0: return '96%';
      case 1: return '88%';
      case 2: return '92%';
      case 3: return '85%';
      default: return '90%';
    }
  };

  return (
    <section
      id="insight"
      className="relative bg-[#08090a] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-12 border-b border-[#2d3139] overflow-hidden"
    >
      {/* Background glow and subtle ambient pattern */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#D0101B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Text Bento Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#1c1f26] to-[#121418] border border-[#2d3139] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-0.5 rounded-full border border-red-500/20 uppercase tracking-wider">
                  PERFORMANCE METRICS
                </span>
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold font-mono">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+34% MoM</span>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                How many <br />
                can <span className="text-[#D0101B]">we reach?</span>
              </h2>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Dengan jangkauan dari media kami, kami yakin Brand dan campaign anda mampu menjangkau audiens penggiat budaya pop yang relevan dan aktif.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#2d3139] flex items-center justify-between text-xs text-gray-400">
              <span className="font-semibold text-gray-300">Verified Analytics</span>
              <span className="font-mono text-[11px] text-gray-500">Q1-Q2 2025</span>
            </div>
          </div>

          {/* Right Stats Bento Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
              {STATS.map((stat, index) => (
                <div
                  key={index}
                  id={`stat-card-${index}`}
                  className="bg-[#121418] border border-[#2d3139] hover:border-[#D0101B]/60 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1c1f26] group shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/20 group-hover:scale-110 transition-transform">
                      {getStatIcon(stat.iconName)}
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 font-semibold uppercase tracking-wider">
                      METRIC #{index + 1}
                    </span>
                  </div>

                  <div className="space-y-1 my-2">
                    <div className="text-3xl sm:text-4xl font-extrabold text-red-400 tracking-tight group-hover:text-red-300 transition-colors">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-white font-bold leading-tight">
                      {stat.label}
                    </div>
                  </div>

                  {/* Bento Progress Indicator */}
                  <div className="pt-4 mt-2 border-t border-[#2d3139]/60 space-y-2">
                    <div className="h-1.5 w-full bg-[#1c1f26] rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-red-600 to-[#D0101B] rounded-full transition-all duration-1000"
                        style={{ width: getProgressPercentage(index) }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-gray-500">
                      <span>High Audience Engagement</span>
                      <span className="font-mono text-gray-400">{getProgressPercentage(index)}</span>
                    </div>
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
