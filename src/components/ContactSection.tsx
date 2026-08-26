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
    <section id="contact" className="bg-[#FAF9F6] py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info Column */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight leading-tight">
                Let's Work <br />
                <span className="text-[#D0101B]">Together!</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Punya brand atau campaign yang ingin bekerjasama dengan Asakusa Media? Yuk, hubungi kami!
              </p>
            </div>

            {/* Contact Details with Icons */}
            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 text-xs text-neutral-700 hover:text-[#D0101B] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-red-50 text-[#D0101B] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-semibold">{COMPANY_INFO.email}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneClean}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-xs text-neutral-700 hover:text-[#D0101B] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-red-50 text-[#D0101B] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="font-semibold">{COMPANY_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-3 text-xs text-neutral-700">
                <div className="w-8 h-8 rounded-full bg-red-50 text-[#D0101B] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="leading-snug text-neutral-600">
                  {COMPANY_INFO.address}
                </span>
              </div>
            </div>

            {/* Quick WhatsApp Action button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleWhatsAppDirect}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 rounded-lg hover:bg-emerald-100 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                Chat Langsung via WhatsApp
              </button>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="bg-white border border-neutral-200 rounded-2xl p-8 text-center space-y-4 shadow-sm">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900">
                  Pesan Berhasil Terkirim!
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto">
                  Terima kasih, <strong>{formData.name}</strong>. Tim Asakusa Media akan segera menghubungi Anda melalui email <strong>{formData.email}</strong> atau nomor telepon Anda.
                </p>
                <div className="pt-4 flex justify-center gap-3">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', company: '', phone: '', message: '' });
                      if (onClearPackage) onClearPackage();
                    }}
                    className="px-5 py-2 text-xs font-bold bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-lg"
                  >
                    Kirim Pesan Lain
                  </button>
                  <button
                    onClick={handleWhatsAppDirect}
                    className="px-5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
                  >
                    Follow up via WhatsApp
                  </button>
                </div>
              </div>
            ) : (
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                className="space-y-3.5 bg-transparent"
              >
                {/* Selected Package notification badge */}
                {selectedPackage && (
                  <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-[#D0101B]">
                    <span>
                      Paket yang dipilih: <strong>{selectedPackage}</strong>
                    </span>
                    {onClearPackage && (
                      <button
                        type="button"
                        onClick={onClearPackage}
                        className="text-[11px] underline hover:text-red-900"
                      >
                        Ubah Paket
                      </button>
                    )}
                  </div>
                )}

                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <input
                      type="text"
                      name="name"
                      id="input-name"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-neutral-200/90 rounded-lg text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      id="input-email"
                      required
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-neutral-200/90 rounded-lg text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Company & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <input
                      type="text"
                      name="company"
                      id="input-company"
                      placeholder="Company / Brand"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-neutral-200/90 rounded-lg text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      id="input-phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-neutral-200/90 rounded-lg text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 3: Message */}
                <div>
                  <textarea
                    name="message"
                    id="input-message"
                    rows={4}
                    required
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-neutral-200/90 rounded-lg text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#D0101B] focus:ring-1 focus:ring-[#D0101B] transition-colors resize-none"
                  />
                </div>

                {/* Row 4: Submit Button */}
                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    id="btn-submit-message"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-3 bg-[#B9131C] hover:bg-[#A00F17] text-white font-extrabold text-xs tracking-wider uppercase rounded-lg shadow-md shadow-red-950/10 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {loading ? (
                      <span>Mengirim...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>SEND MESSAGE</span>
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
