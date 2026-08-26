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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-[#111116] border border-neutral-700 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-neutral-300 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Poster Image */}
        <div className="relative aspect-4/3 w-full overflow-hidden bg-black">
          <img
            src={concert.image}
            alt={`${concert.artist} - ${concert.tourName}`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <span className="inline-block px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-[#D0101B] text-white rounded mb-1">
              Official Media Partner
            </span>
            <h3 className="text-2xl font-black tracking-tight text-white">
              {concert.artist}
            </h3>
            <p className="text-xs text-neutral-300 font-medium">
              {concert.tourName}
            </p>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xs bg-neutral-900/80 p-3.5 rounded-xl border border-neutral-800">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#D0101B] shrink-0" />
              <div>
                <div className="text-[10px] text-neutral-400 font-semibold uppercase">Date</div>
                <div className="font-bold text-white">{concert.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D0101B] shrink-0" />
              <div>
                <div className="text-[10px] text-neutral-400 font-semibold uppercase">Venue</div>
                <div className="font-bold text-white truncate">{concert.venue}</div>
              </div>
            </div>
          </div>

          <p className="text-xs text-neutral-300 leading-relaxed">
            Asakusa Media meliput rangkaian konser spektakuler <strong className="text-white">{concert.artist}</strong> di Jakarta dengan dokumentasi komprehensif, liputan live Instagram Stories, review mendalam, dan wawancara antusiasme fans.
          </p>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 text-xs font-bold bg-[#D0101B] hover:bg-[#B50D17] text-white rounded-lg transition-colors"
            >
              Tutup Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
