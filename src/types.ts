export interface NavItem {
  id: string;
  label: string;
  href: string;
  iconName: string;
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  iconName: 'newspaper' | 'mic' | 'message-square' | 'star';
}

export interface StatItem {
  value: string;
  label: string;
  iconName: 'eye' | 'users' | 'file-text' | 'heart';
}

export interface MediaPartnerItem {
  name: string;
  badgeText: string;
  category: string;
  logoBg?: string;
  logoColor?: string;
}

export interface ConcertItem {
  id: string;
  artist: string;
  tourName: string;
  date: string;
  venue: string;
  image: string;
  themeColor: string;
}

export interface BrandPartner {
  name: string;
  category?: string;
  logoSvg?: string;
}

export interface RatePackage {
  id: string;
  name: string;
  price: string;
  isPopular?: boolean;
  features: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  selectedPackage?: string;
}
