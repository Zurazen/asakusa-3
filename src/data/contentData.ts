import {
  NavItem,
  ServiceCard,
  StatItem,
  MediaPartnerItem,
  ConcertItem,
  BrandPartner,
  RatePackage
} from '../types';

import heroArt from '../assets/images/asakusa_hero_art_1787757300751.jpg';
import sidebarBg from '../assets/images/asakusa_sidebar_bg_1787757315998.jpg';
import toriiArt from '../assets/images/asakusa_torii_art_1787757331190.jpg';
import concertYoasobi from '../assets/images/concert_yoasobi_1787757353365.jpg';
import concertRadwimps from '../assets/images/concert_radwimps_1787757372086.jpg';
import concertSpyair from '../assets/images/concert_spyair_1787757386633.jpg';
import concertFlow from '../assets/images/concert_flow_1787757407894.jpg';

export const ASSETS = {
  heroArt,
  sidebarBg,
  toriiArt,
  concertYoasobi,
  concertRadwimps,
  concertSpyair,
  concertFlow
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home', iconName: 'home' },
  { id: 'about', label: 'ABOUT', href: '#about', iconName: 'info' },
  { id: 'what-we-do', label: 'WHAT WE DO', href: '#what-we-do', iconName: 'briefcase' },
  { id: 'insight', label: 'INSIGHT', href: '#insight', iconName: 'pie-chart' },
  { id: 'partner', label: 'PARTNER', href: '#partner', iconName: 'users' },
  { id: 'rate-card', label: 'RATE CARD', href: '#rate-card', iconName: 'credit-card' },
  { id: 'contact', label: 'CONTACT', href: '#contact', iconName: 'phone' },
];

export const COMPANY_INFO = {
  name: 'asakusa media',
  tagline: 'Company Profile',
  year: '2025',
  japaneseName: '浅草メディア',
  email: 'asakusanimedia@gmail.com',
  phone: '+62 856-9527-1415',
  phoneClean: '6285695271415',
  address: 'Jl Taman Sari III no 33H Maphar, Taman Sari, Jakarta Barat',
  aboutParagraphs: [
    'Asakusa Media adalah sebuah media yang bergerak di bidang kreatif dan berpusat kepada pasar penggiat budaya populer seperti serial tv, komik dan game.',
    'Dengan pengalaman lebih dari 4 tahun, kami selalu berfokus untuk memberikan konten yang informatif, menarik, dan dibahas secara mendalam.'
  ],
  whyWeDoParagraphs: [
    'Kami percaya bahwa literasi masyarakat yang baik juga dipengaruhi oleh bagaimana sebuah informasi dikemas dan dibawakan.',
    'Atas dasar itulah, kami selalu berusaha untuk membuat konten yang mampu mengemas sebuah informasi secara menarik, mendalam namun tetap faktual.'
  ]
};

export const WHAT_WE_DO_SERVICES: ServiceCard[] = [
  {
    id: 'news',
    title: 'News',
    description: 'Menyajikan berita terbaru dan terhangat seputar budaya populer secara cepat dan akurat.',
    iconName: 'newspaper'
  },
  {
    id: 'event-report',
    title: 'Event Report',
    description: 'Laporan mendalam seputar event, konser, dan acara budaya populer.',
    iconName: 'mic'
  },
  {
    id: 'discussion',
    title: 'Discussion',
    description: 'Ruang diskusi dan analisis mendalam seputar serial TV, komik, dan game.',
    iconName: 'message-square'
  },
  {
    id: 'recommendation',
    title: 'Recommendation',
    description: 'Rekomendasi terbaik untuk tontonan, bacaan, dan permainan yang wajib kamu coba.',
    iconName: 'star'
  }
];

export const STATS: StatItem[] = [
  {
    value: '22M+',
    label: 'Our Monthly Views',
    iconName: 'eye'
  },
  {
    value: '2M+',
    label: 'Users Reached per Month',
    iconName: 'users'
  },
  {
    value: '200+',
    label: 'Content per Month',
    iconName: 'file-text'
  },
  {
    value: '43K+',
    label: 'Followers',
    iconName: 'heart'
  }
];

export const MEDIA_PARTNERS: MediaPartnerItem[] = [
  {
    name: 'COMIC FRONTIER',
    badgeText: 'COMIC\nFRONTIER',
    category: 'Pop Culture & Doujin Market'
  },
  {
    name: 'INDONESIA COMIC CON',
    badgeText: 'INDONESIA\nCOMIC CON',
    category: 'Pop Culture Convention'
  },
  {
    name: 'AFA ID 23',
    badgeText: 'AFAID23\nANIME FESTIVAL ASIA',
    category: 'Anime & Music Festival'
  },
  {
    name: 'CREATORS SUPER FEST',
    badgeText: 'CREATORS\nSUPER\nFEST',
    category: 'Creators & Cosplay Event'
  }
];

export const CONCERT_PARTNERS: ConcertItem[] = [
  {
    id: 'yoasobi',
    artist: 'YOASOBI',
    tourName: 'LIVE IN JAKARTA',
    date: '16 JAN 2024',
    venue: 'ISTORA SENAYAN',
    image: concertYoasobi,
    themeColor: 'from-pink-600/80 to-purple-900/90'
  },
  {
    id: 'radwimps',
    artist: 'RADWIMPS',
    tourName: 'LIVE IN JAKARTA',
    date: '19 MAY 2024',
    venue: 'BEACH CITY INTERNATIONAL STADIUM',
    image: concertRadwimps,
    themeColor: 'from-cyan-600/80 to-blue-950/90'
  },
  {
    id: 'spyair',
    artist: 'SPYAIR',
    tourName: 'LIVE IN JAKARTA',
    date: '28 JAN 2023',
    venue: 'ISTORA SENAYAN',
    image: concertSpyair,
    themeColor: 'from-amber-600/80 to-orange-950/90'
  },
  {
    id: 'flow',
    artist: 'FLOW',
    tourName: 'WORLD TOUR ANIME SHIBARI 2024',
    date: '30 APR 2024',
    venue: 'THE KASABLANKA HALL',
    image: concertFlow,
    themeColor: 'from-red-600/80 to-rose-950/90'
  }
];

export const BRAND_PARTNERS: BrandPartner[] = [
  { name: 'NETFLIX', category: 'Streaming' },
  { name: 'BANDAI NAMCO', category: 'Gaming & Anime' },
  { name: 'KODANSHA', category: 'Publishing & Manga' },
  { name: 'UNIQLO', category: 'Apparel' },
  { name: 'TOHO animation', category: 'Animation Studio' },
  { name: 'SONY', category: 'Music & Entertainment' },
  { name: 'MUSE indonesia', category: 'Anime Licensor' },
  { name: 'ANIPLUS', category: 'Broadcasting' },
  { name: 'MI', category: 'Technology' },
  { name: 'WB', category: 'Warner Bros. Entertainment' },
  { name: 'HOYOVERSE', category: 'Gaming' },
  { name: 'SEGA', category: 'Gaming' }
];

export const RATE_PACKAGES: RatePackage[] = [
  {
    id: 'bronze',
    name: 'BRONZE',
    price: 'Rp 2.000.000',
    isPopular: false,
    features: [
      '1x Instagram Feed',
      '1x Instagram Story',
      '1x X (Twitter) Post',
      '1x Facebook Post'
    ]
  },
  {
    id: 'silver',
    name: 'SILVER',
    price: 'Rp 3.500.000',
    isPopular: true,
    features: [
      '1x Instagram Feed',
      '2x Instagram Story',
      '1x X (Twitter) Post',
      '1x Facebook Post',
      '1x TikTok Video'
    ]
  },
  {
    id: 'gold',
    name: 'GOLD',
    price: 'Rp 5.500.000',
    isPopular: false,
    features: [
      '1x Instagram Feed',
      '3x Instagram Story',
      '1x X (Twitter) Post',
      '1x Facebook Post',
      '1x TikTok Video',
      '1x YouTube Community Post'
    ]
  }
];

export const INSTAGRAM_RATES = [
  { service: 'Single Feed Post (1 Image)', price: 'Rp 750.000', notes: 'Caption copywriting + Targeted hashtags' },
  { service: 'Carousel Post (Up to 5 Slides)', price: 'Rp 1.100.000', notes: 'Design layout review + Deep breakdown' },
  { service: 'Reels Video (up to 60s)', price: 'Rp 1.600.000', notes: 'Scripting, voiceover & dynamic subtitles' },
  { service: 'Collaborative Post (Joint Collab)', price: 'Rp 1.850.000', notes: 'Posted simultaneously on both profiles' },
];

export const STORY_RATES = [
  { service: 'Single Story (24 Hours)', price: 'Rp 350.000', notes: 'Includes link sticker & brand mention' },
  { service: 'Story Blast Bundle (3x Stories)', price: 'Rp 850.000', notes: 'Sequential storytelling with call to action' },
  { service: 'Interactive Quiz / Poll Story', price: 'Rp 650.000', notes: 'High engagement interactive widget' },
  { service: 'Highlight Story Archive (30 Days)', price: 'Rp 1.200.000', notes: 'Pinned on profile bio for 1 full month' },
];
