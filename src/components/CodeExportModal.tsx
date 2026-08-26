import React, { useState } from 'react';
import { X, Copy, Check, Code2, Download, ExternalLink, FileCode } from 'lucide-react';

interface CodeExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CodeExportModal: React.FC<CodeExportModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'standalone' | 'html' | 'css' | 'js'>('standalone');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const standaloneHtmlCode = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Asakusa Media - Company Profile 2025</title>
  <!-- Google Fonts & Tailwind CDN -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&family=Shippori+Mincho:wght@700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Font Awesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; }
    .japanese-vertical { writing-mode: vertical-rl; font-family: 'Shippori Mincho', serif; }
  </style>
</head>
<body class="bg-[#F8F9FA] text-[#111111] antialiased">

  <div class="min-h-screen flex flex-col lg:flex-row">
    <!-- LEFT SIDEBAR -->
    <aside class="w-full lg:w-64 bg-[#0A0A0C] text-white flex-shrink-0 flex flex-col justify-between border-r border-neutral-900 lg:fixed lg:top-0 lg:bottom-0 lg:left-0 z-40">
      <div class="p-6">
        <!-- Logo -->
        <a href="#home" class="block mb-8">
          <div class="font-extrabold text-2xl tracking-tighter text-white">
            asakusa<span class="inline-block w-1.5 h-1.5 rounded-full bg-[#D0101B] ml-0.5"></span>
          </div>
          <div class="font-black text-2xl tracking-tight text-[#D0101B] -mt-1">
            media
          </div>
        </a>

        <!-- Navigation Menu -->
        <nav class="space-y-1.5 text-xs font-bold tracking-wider">
          <a href="#home" class="flex items-center gap-3 px-3.5 py-2.5 rounded bg-[#8F0E16] text-white"><i class="fa-solid fa-house w-4"></i> HOME</a>
          <a href="#about" class="flex items-center gap-3 px-3.5 py-2.5 rounded text-neutral-400 hover:text-white hover:bg-white/5"><i class="fa-solid fa-circle-info w-4"></i> ABOUT</a>
          <a href="#what-we-do" class="flex items-center gap-3 px-3.5 py-2.5 rounded text-neutral-400 hover:text-white hover:bg-white/5"><i class="fa-solid fa-briefcase w-4"></i> WHAT WE DO</a>
          <a href="#insight" class="flex items-center gap-3 px-3.5 py-2.5 rounded text-neutral-400 hover:text-white hover:bg-white/5"><i class="fa-solid fa-chart-pie w-4"></i> INSIGHT</a>
          <a href="#partner" class="flex items-center gap-3 px-3.5 py-2.5 rounded text-neutral-400 hover:text-white hover:bg-white/5"><i class="fa-solid fa-users w-4"></i> PARTNER</a>
          <a href="#rate-card" class="flex items-center gap-3 px-3.5 py-2.5 rounded text-neutral-400 hover:text-white hover:bg-white/5"><i class="fa-solid fa-credit-card w-4"></i> RATE CARD</a>
          <a href="#contact" class="flex items-center gap-3 px-3.5 py-2.5 rounded text-neutral-400 hover:text-white hover:bg-white/5"><i class="fa-solid fa-phone w-4"></i> CONTACT</a>
        </nav>
      </div>

      <!-- Bottom Contacts -->
      <div class="p-6 border-t border-neutral-800/60 bg-black/40 text-[11px] space-y-3">
        <div class="flex items-center gap-2 text-neutral-300">
          <i class="fa-solid fa-envelope text-[#D0101B]"></i> asakusanimedia@gmail.com
        </div>
        <div class="flex items-center gap-2 text-neutral-300">
          <i class="fa-solid fa-phone text-[#D0101B]"></i> +62 856-9527-1415
        </div>
        <div class="flex items-start gap-2 text-neutral-400 text-[10px]">
          <i class="fa-solid fa-location-dot text-[#D0101B] mt-0.5"></i> Jl Taman Sari III no 33H Maphar, Jakarta Barat
        </div>
        <div class="pt-2 flex items-center justify-between border-t border-neutral-800/40 text-neutral-400">
          <div class="flex gap-3 text-sm">
            <i class="fa-brands fa-instagram hover:text-white cursor-pointer"></i>
            <i class="fa-brands fa-x-twitter hover:text-white cursor-pointer"></i>
            <i class="fa-brands fa-youtube hover:text-white cursor-pointer"></i>
            <i class="fa-brands fa-tiktok hover:text-white cursor-pointer"></i>
          </div>
          <span class="text-[9px]">© 2025</span>
        </div>
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1 lg:ml-64 bg-white min-h-screen">
      <!-- 1. HERO SECTION -->
      <section id="home" class="py-16 px-6 lg:px-12 border-b border-neutral-200">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-4 flex justify-center">
            <div class="w-64 h-64 rounded-full overflow-hidden border-4 border-white shadow-xl bg-neutral-100 flex items-center justify-center relative">
              <div class="w-44 h-44 rounded-full bg-red-600 absolute"></div>
              <i class="fa-solid fa-torii-gate text-7xl text-neutral-900 relative z-10"></i>
            </div>
          </div>
          <div class="lg:col-span-7 space-y-4">
            <h1 class="text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight">
              asakusa<span class="text-[#D0101B] block">media</span>
            </h1>
            <h2 class="text-lg font-bold text-[#D0101B]">Company Profile</h2>
            <p class="text-sm text-neutral-700 leading-relaxed">
              Asakusa Media adalah sebuah media yang bergerak di bidang kreatif dan berpusat kepada pasar penggiat budaya populer seperti serial tv, komik dan game.
            </p>
            <p class="text-sm text-neutral-700 leading-relaxed">
              Dengan pengalaman lebih dari 4 tahun, kami selalu berfokus untuk memberikan konten yang informatif, menarik, dan dibahas secara mendalam.
            </p>
          </div>
          <div class="hidden lg:flex lg:col-span-1 flex-col items-center justify-between h-56 select-none">
            <div class="japanese-vertical text-[#991B1B] font-bold text-sm tracking-[0.3em]">浅草メディア</div>
            <div class="w-0.5 h-12 bg-[#D0101B]"></div>
            <div class="text-[#D0101B] font-black text-xs font-mono">2 0 2 5</div>
          </div>
        </div>
      </section>

      <!-- 2. WHAT WE DO & WHY WE DO THIS -->
      <section id="what-we-do" class="bg-[#FAF9F6] py-16 px-6 lg:px-12 border-b border-neutral-200">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-7 space-y-6">
            <div>
              <h2 class="text-2xl font-extrabold text-neutral-900">What <span class="text-[#D0101B]">we do</span></h2>
              <div class="w-8 h-1 bg-[#D0101B] mt-2 rounded"></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div class="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
                <i class="fa-solid fa-newspaper text-xl text-[#D0101B] mb-2"></i>
                <h3 class="font-bold text-xs text-neutral-900">News</h3>
                <p class="text-[10px] text-neutral-600 mt-1">Menyajikan berita terbaru dan terhangat seputar budaya populer.</p>
              </div>
              <div class="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
                <i class="fa-solid fa-microphone text-xl text-[#D0101B] mb-2"></i>
                <h3 class="font-bold text-xs text-neutral-900">Event Report</h3>
                <p class="text-[10px] text-neutral-600 mt-1">Laporan mendalam seputar event, konser, dan acara budaya.</p>
              </div>
              <div class="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
                <i class="fa-solid fa-comments text-xl text-[#D0101B] mb-2"></i>
                <h3 class="font-bold text-xs text-neutral-900">Discussion</h3>
                <p class="text-[10px] text-neutral-600 mt-1">Ruang diskusi & analisis serial TV, komik, dan game.</p>
              </div>
              <div class="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
                <i class="fa-solid fa-star text-xl text-[#D0101B] mb-2"></i>
                <h3 class="font-bold text-xs text-neutral-900">Recommendation</h3>
                <p class="text-[10px] text-neutral-600 mt-1">Rekomendasi terbaik tontonan dan bacaan wajib.</p>
              </div>
            </div>
          </div>
          <div id="about" class="lg:col-span-5 space-y-4">
            <div>
              <h2 class="text-2xl font-extrabold text-neutral-900">Why <span class="text-[#D0101B]">we do this?</span></h2>
              <div class="w-8 h-1 bg-[#D0101B] mt-2 rounded"></div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed">
              Kami percaya bahwa literasi masyarakat yang baik juga dipengaruhi oleh bagaimana sebuah informasi dikemas dan dibawakan.
            </p>
            <p class="text-xs text-neutral-700 leading-relaxed">
              Atas dasar itulah, kami selalu berusaha untuk membuat konten yang mampu mengemas sebuah informasi secara menarik, mendalam namun tetap faktual.
            </p>
          </div>
        </div>
      </section>

      <!-- 3. REACH & STATS (DARK BANNER) -->
      <section id="insight" class="bg-[#0E0E12] text-white py-16 px-6 lg:px-12">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-4 space-y-2">
            <div class="w-8 h-1 bg-[#D0101B] rounded"></div>
            <h2 class="text-2xl lg:text-3xl font-extrabold">How many <br>can <span class="text-[#D0101B]">we reach?</span></h2>
            <div class="text-xs font-bold text-[#D0101B] uppercase">INSIGHT</div>
            <p class="text-xs text-neutral-300">Dengan jangkauan media kami, Brand anda mampu menjangkau pasar yang tepat.</p>
          </div>
          <div class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="bg-[#15151B] border border-neutral-800 rounded-xl p-4 text-center">
              <i class="fa-solid fa-eye text-[#D0101B] mb-2"></i>
              <div class="text-2xl font-black">22M+</div>
              <div class="text-[10px] text-neutral-400">Our Monthly Views</div>
            </div>
            <div class="bg-[#15151B] border border-neutral-800 rounded-xl p-4 text-center">
              <i class="fa-solid fa-users text-[#D0101B] mb-2"></i>
              <div class="text-2xl font-black">2M+</div>
              <div class="text-[10px] text-neutral-400">Users Reached / Month</div>
            </div>
            <div class="bg-[#15151B] border border-neutral-800 rounded-xl p-4 text-center">
              <i class="fa-solid fa-file-lines text-[#D0101B] mb-2"></i>
              <div class="text-2xl font-black">200+</div>
              <div class="text-[10px] text-neutral-400">Content per Month</div>
            </div>
            <div class="bg-[#15151B] border border-neutral-800 rounded-xl p-4 text-center">
              <i class="fa-solid fa-heart text-[#D0101B] mb-2"></i>
              <div class="text-2xl font-black">43K+</div>
              <div class="text-[10px] text-neutral-400">Followers</div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. PARTNERS & CONCERTS -->
      <section id="partner" class="py-16 px-6 lg:px-12 border-b border-neutral-200">
        <div class="max-w-5xl mx-auto space-y-12">
          <!-- Event Partners -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div class="lg:col-span-4">
              <h2 class="text-2xl font-extrabold">Media <span class="text-[#D0101B]">Partner</span></h2>
              <p class="text-xs text-neutral-600 mt-1">Kami telah dipercayai sebagai media partner untuk beberapa event :</p>
            </div>
            <div class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="p-3 bg-neutral-100 rounded-lg text-center font-black text-xs">COMIC FRONTIER</div>
              <div class="p-3 bg-neutral-100 rounded-lg text-center font-black text-xs text-pink-600">INDONESIA COMIC CON</div>
              <div class="p-3 bg-neutral-100 rounded-lg text-center font-black text-xs">AFA ID 23</div>
              <div class="p-3 bg-neutral-100 rounded-lg text-center font-black text-xs text-red-600">CREATORS SUPER FEST</div>
            </div>
          </div>

          <!-- Concert Partners -->
          <div class="space-y-4">
            <h3 class="text-xl font-extrabold">Concert <span class="text-[#D0101B]">Media Partner</span></h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="bg-neutral-900 text-white rounded-xl p-4 aspect-3/4 flex flex-col justify-end relative overflow-hidden">
                <div class="text-xs font-black">YOASOBI</div>
                <div class="text-[9px] text-neutral-300">LIVE IN JAKARTA (16 Jan 2024)</div>
              </div>
              <div class="bg-neutral-900 text-white rounded-xl p-4 aspect-3/4 flex flex-col justify-end relative overflow-hidden">
                <div class="text-xs font-black">RADWIMPS</div>
                <div class="text-[9px] text-neutral-300">LIVE IN JAKARTA (19 May 2024)</div>
              </div>
              <div class="bg-neutral-900 text-white rounded-xl p-4 aspect-3/4 flex flex-col justify-end relative overflow-hidden">
                <div class="text-xs font-black">SPYAIR</div>
                <div class="text-[9px] text-neutral-300">LIVE IN JAKARTA (28 Jan 2023)</div>
              </div>
              <div class="bg-neutral-900 text-white rounded-xl p-4 aspect-3/4 flex flex-col justify-end relative overflow-hidden">
                <div class="text-xs font-black">FLOW</div>
                <div class="text-[9px] text-neutral-300">WORLD TOUR 2024 (30 Apr 2024)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. RATE CARD -->
      <section id="rate-card" class="bg-[#FAF9F6] py-16 px-6 lg:px-12 border-b border-neutral-200">
        <div class="max-w-5xl mx-auto space-y-8">
          <div>
            <h2 class="text-2xl font-extrabold">Our <span class="text-[#D0101B]">Rate Card</span></h2>
            <div class="w-8 h-1 bg-[#D0101B] mt-2 rounded"></div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <!-- BRONZE -->
            <div class="bg-white p-6 rounded-2xl border border-neutral-200 flex flex-col justify-between">
              <div>
                <div class="text-center pb-3 border-b border-neutral-100">
                  <h3 class="font-black text-sm">BRONZE</h3>
                  <div class="text-2xl font-black mt-1">Rp 2.000.000</div>
                </div>
                <ul class="text-xs space-y-2 mt-4 text-neutral-600">
                  <li>• 1x Instagram Feed</li>
                  <li>• 1x Instagram Story</li>
                  <li>• 1x X (Twitter) Post</li>
                  <li>• 1x Facebook Post</li>
                </ul>
              </div>
              <button onclick="document.getElementById('input-message').value='Saya tertarik memilih Paket Bronze'; window.location.href='#contact';" class="w-full mt-6 py-2 border border-neutral-300 rounded font-bold text-xs uppercase hover:bg-neutral-50">PILIH PAKET</button>
            </div>

            <!-- SILVER (FEATURED) -->
            <div class="bg-[#B9131C] text-white p-6 rounded-2xl shadow-xl flex flex-col justify-between">
              <div>
                <div class="text-center pb-3 border-b border-red-700/50">
                  <h3 class="font-black text-sm">SILVER</h3>
                  <div class="text-2xl font-black mt-1">Rp 3.500.000</div>
                </div>
                <ul class="text-xs space-y-2 mt-4 text-red-50">
                  <li>• 1x Instagram Feed</li>
                  <li>• 2x Instagram Story</li>
                  <li>• 1x X (Twitter) Post</li>
                  <li>• 1x Facebook Post</li>
                  <li>• 1x TikTok Video</li>
                </ul>
              </div>
              <button onclick="document.getElementById('input-message').value='Saya tertarik memilih Paket Silver'; window.location.href='#contact';" class="w-full mt-6 py-2 bg-white text-[#B9131C] rounded font-bold text-xs uppercase hover:bg-neutral-100">PILIH PAKET</button>
            </div>

            <!-- GOLD -->
            <div class="bg-white p-6 rounded-2xl border border-neutral-200 flex flex-col justify-between">
              <div>
                <div class="text-center pb-3 border-b border-neutral-100">
                  <h3 class="font-black text-sm">GOLD</h3>
                  <div class="text-2xl font-black mt-1">Rp 5.500.000</div>
                </div>
                <ul class="text-xs space-y-2 mt-4 text-neutral-600">
                  <li>• 1x Instagram Feed</li>
                  <li>• 3x Instagram Story</li>
                  <li>• 1x X (Twitter) Post</li>
                  <li>• 1x Facebook Post</li>
                  <li>• 1x TikTok Video</li>
                  <li>• 1x YouTube Community Post</li>
                </ul>
              </div>
              <button onclick="document.getElementById('input-message').value='Saya tertarik memilih Paket Gold'; window.location.href='#contact';" class="w-full mt-6 py-2 border border-neutral-300 rounded font-bold text-xs uppercase hover:bg-neutral-50">PILIH PAKET</button>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. CONTACT FORM -->
      <section id="contact" class="py-16 px-6 lg:px-12 bg-white">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-2xl font-extrabold">Let's Work <br><span class="text-[#D0101B]">Together!</span></h2>
            <p class="text-xs text-neutral-600">Punya brand atau campaign yang ingin bekerjasama dengan Asakusa Media? Yuk, hubungi kami!</p>
            <div class="space-y-2 text-xs text-neutral-700 pt-2">
              <div><i class="fa-solid fa-envelope text-[#D0101B] mr-2"></i> asakusanimedia@gmail.com</div>
              <div><i class="fa-solid fa-phone text-[#D0101B] mr-2"></i> +62 856-9527-1415</div>
              <div><i class="fa-solid fa-location-dot text-[#D0101B] mr-2"></i> Jl Taman Sari III no 33H, Jakarta Barat</div>
            </div>
          </div>
          <div class="lg:col-span-8">
            <form onsubmit="event.preventDefault(); alert('Terima kasih! Pesan Anda telah terkirim ke tim Asakusa Media.');" class="space-y-3">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="text" required placeholder="Your Name" class="w-full p-3 bg-neutral-50 border border-neutral-200 rounded text-xs">
                <input type="email" required placeholder="Email" class="w-full p-3 bg-neutral-50 border border-neutral-200 rounded text-xs">
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="text" placeholder="Company / Brand" class="w-full p-3 bg-neutral-50 border border-neutral-200 rounded text-xs">
                <input type="tel" placeholder="Phone Number" class="w-full p-3 bg-neutral-50 border border-neutral-200 rounded text-xs">
              </div>
              <textarea id="input-message" rows="4" required placeholder="Your Message" class="w-full p-3 bg-neutral-50 border border-neutral-200 rounded text-xs"></textarea>
              <div class="flex justify-end">
                <button type="submit" class="px-8 py-3 bg-[#B9131C] text-white font-extrabold text-xs uppercase rounded hover:bg-red-800">SEND MESSAGE</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  </div>

</body>
</html>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(standaloneHtmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([standaloneHtmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'asakusa-media-company-profile.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-[#101014] border border-neutral-700 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl text-white overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-neutral-800 flex items-center justify-between bg-[#15151B]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#D0101B]/20 text-[#D0101B] rounded-lg">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">
                Source Code Web Asakusa Media (HTML, JS, CSS)
              </h3>
              <p className="text-xs text-neutral-400">
                Single-file standalone HTML + Tailwind CSS + FontAwesome yang siap langsung dijalankan di browser
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download .html
            </button>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold bg-[#D0101B] hover:bg-[#B50D17] text-white rounded-lg transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Tersalin!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Salin Kode
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Code Content Box */}
        <div className="flex-1 p-4 overflow-auto bg-[#0A0A0C]">
          <pre className="text-xs font-mono text-neutral-300 leading-relaxed select-all">
            <code>{standaloneHtmlCode}</code>
          </pre>
        </div>

        {/* Footer info */}
        <div className="p-3 bg-[#15151B] border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
          <span>Format: Standalone HTML5 + Tailwind CSS + Vanilla JS</span>
          <span className="font-mono text-[11px] text-neutral-500">asakusa-media-2025</span>
        </div>
      </div>
    </div>
  );
};
