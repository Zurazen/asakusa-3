import React from 'react';
import { X, Calendar, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import { ConcertItem } from '../types';

interface ConcertModalProps {
  concert: ConcertItem | null;
  onClose: () => void;
}

export const ConcertModal: React.FC<ConcertModalProps> = ({ concert, onClose }) => {
  if (!concert) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-[#121418] border border-[#2d3139] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#08090a]/80 hover:bg-[#08090a] text-gray-300 hover:text-white border border-[#2d3139] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Poster Image */}
        <div className="relative aspect-4/3 w-full overflow-hidden bg-[#08090a]">
          <img
            src={concert.image}
            alt={`${concert.artist} - ${concert.tourName}`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121418] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-3 py-1 text-[9px] font-bold tracking-wider uppercase bg-[#D0101B] text-white rounded-full mb-2">
              Official Media Partner
            </span>
            <h3 className="text-2xl font-black tracking-tight text-white">
              {concert.artist}
            </h3>
            <p className="text-xs text-gray-300 font-medium">
              {concert.tourName}
            </p>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-2 gap-3 text-xs bg-[#08090a] p-4 rounded-2xl border border-[#2d3139]">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#D0101B] shrink-0" />
              <div>
                <div className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Date</div>
                <div className="font-bold text-white">{concert.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#D0101B] shrink-0" />
              <div>
                <div className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Venue</div>
                <div className="font-bold text-white truncate">{concert.venue}</div>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            Asakusa Media meliput rangkaian konser spektakuler <strong className="text-white">{concert.artist}</strong> di Jakarta dengan dokumentasi komprehensif, liputan live Instagram Stories, review mendalam, dan wawancara antusiasme fans.
          </p>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 text-xs font-bold bg-[#D0101B] hover:bg-[#B50D17] text-white rounded-full transition-colors cursor-pointer shadow-lg shadow-red-950/40"
            >
              Tutup Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
