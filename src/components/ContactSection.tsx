import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/contentData';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  selectedPackage?: string;
  onClearPackage?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedPackage,
  onClearPackage
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending message
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleWhatsAppDirect = () => {
    const text = `Halo Asakusa Media, saya ${formData.name || 'Calon Partner'}${
      formData.company ? ` dari ${formData.company}` : ''
    }. ${
      selectedPackage ? `Tertarik dengan paket ${selectedPackage}. ` : ''
    }${formData.message ? `Pesan: ${formData.message}` : 'Ingin mendiskusikan peluang kerjasama & media partnership.'}`;

    const url = `https://wa.me/${COMPANY_INFO.phoneClean}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="bg-[#08090a] py-12 sm:py-16 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Info Bento Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#1c1f26] to-[#121418] border border-[#2d3139] rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-0.5 rounded-full border border-red-500/20 uppercase tracking-wider">
                GET IN TOUCH
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Let's Work <br />
                <span className="text-[#D0101B]">Together!</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Punya brand, project kreatif, atau event campaign yang ingin bekerjasama dengan Asakusa Media? Diskusikan ide Anda bersama tim kami.
              </p>
            </div>

            {/* Contact Details with Bento Badges */}
            <div className="space-y-3.5 pt-2">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 text-xs text-gray-300 hover:text-white transition-colors group p-2.5 rounded-2xl bg-[#08090a]/50 border border-[#2d3139] hover:border-[#D0101B]/50"
              >
                <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4 text-[#D0101B]" />
                </div>
                <span className="font-semibold truncate">{COMPANY_INFO.email}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneClean}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-xs text-gray-300 hover:text-white transition-colors group p-2.5 rounded-2xl bg-[#08090a]/50 border border-[#2d3139] hover:border-[#D0101B]/50"
              >
                <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4 text-[#D0101B]" />
                </div>
                <span className="font-semibold">{COMPANY_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-3 text-xs text-gray-400 p-2.5 rounded-2xl bg-[#08090a]/50 border border-[#2d3139]">
                <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#D0101B]" />
                </div>
                <span className="leading-snug text-gray-300">
                  {COMPANY_INFO.address}
                </span>
              </div>
            </div>

            {/* Quick WhatsApp Action button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleWhatsAppDirect}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 rounded-full hover:bg-emerald-900/50 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                Chat via WhatsApp Business
              </button>
            </div>
          </div>

          {/* Right Form Bento Card */}
          <div className="lg:col-span-8 bg-[#121418] border border-[#2d3139] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            {submitted ? (
              <div className="border border-[#2d3139] bg-[#1c1f26] rounded-3xl p-8 text-center space-y-4 my-auto">
                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  Pesan Berhasil Terkirim!
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto">
                  Terima kasih, <strong>{formData.name}</strong>. Tim Asakusa Media akan segera menghubungi Anda melalui email <strong>{formData.email}</strong> atau nomor telepon Anda.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', company: '', phone: '', message: '' });
                      if (onClearPackage) onClearPackage();
                    }}
                    className="px-6 py-2.5 text-xs font-bold bg-[#08090a] hover:bg-[#121418] border border-[#2d3139] text-gray-300 rounded-full cursor-pointer transition-colors"
                  >
                    Kirim Pesan Lain
                  </button>
                  <button
                    onClick={handleWhatsAppDirect}
                    className="px-6 py-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-full cursor-pointer transition-colors shadow"
                  >
                    Follow up via WhatsApp
                  </button>
                </div>
              </div>
            ) : (
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                className="space-y-4 flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  {/* Selected Package notification badge */}
                  {selectedPackage && (
                    <div className="flex items-center justify-between p-3.5 bg-red-500/10 border border-red-500/30 rounded-2xl text-xs text-red-300">
                      <span>
                        Paket yang dipilih: <strong className="text-white">{selectedPackage}</strong>
                      </span>
                      {onClearPackage && (
                        <button
                          type="button"
                          onClick={onClearPackage}
                          className="text-[11px] underline hover:text-white cursor-pointer"
                        >
                          Ubah Paket
                        </button>
                      )}
                    </div>
                  )}

                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="input-name"
                        required
                        placeholder="Contoh: Rian Pratama"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#08090a] border border-[#2d3139] rounded-2xl text-xs sm:text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                        Alamat Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="input-email"
                        required
                        placeholder="nama@perusahaan.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#08090a] border border-[#2d3139] rounded-2xl text-xs sm:text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                        Perusahaan / Brand
                      </label>
                      <input
                        type="text"
                        name="company"
                        id="input-company"
                        placeholder="Nama Brand atau Komunitas"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#08090a] border border-[#2d3139] rounded-2xl text-xs sm:text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                        Nomor WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="input-phone"
                        placeholder="08123456789"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#08090a] border border-[#2d3139] rounded-2xl text-xs sm:text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 3: Message */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                      Deskripsi Kebutuhan / Pesan *
                    </label>
                    <textarea
                      name="message"
                      id="input-message"
                      rows={4}
                      required
                      placeholder="Jelaskan kebutuhan campaign, timeline, atau penawaran media partnership..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#08090a] border border-[#2d3139] rounded-2xl text-xs sm:text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Row 4: Submit Button */}
                <div className="flex items-center justify-between pt-4 border-t border-[#2d3139] mt-4">
                  <span className="text-[11px] text-gray-500">
                    Respon cepat dalam kurun waktu 1x24 jam.
                  </span>
                  <button
                    type="submit"
                    id="btn-submit-message"
                    disabled={loading}
                    className="px-8 py-3 bg-[#D0101B] hover:bg-[#B50D17] text-white font-extrabold text-xs tracking-wider uppercase rounded-full shadow-lg shadow-red-950/40 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {loading ? (
                      <span>Mengirim...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>KIRIM PESAN</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
