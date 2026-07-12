export interface WeddingSettings {
  showMusic: boolean;
  showCountdown: boolean;
  showStory: boolean;
  showGallery: boolean;
  showGift: boolean;
  showRSVP: boolean;
  showWishes: boolean;
}

export interface WeddingTheme {
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export interface WeddingInfo {
  title: string;
  subtitle: string;
}

export interface Couple {
  fullName: string;
  nickname: string;
  father: string;
  mother: string;
  photo: string;
}

export interface EventItem {
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  maps: string;
}

export interface GiftAccount {
  bank: string;
  number: string;
  name: string;
  logo?: string;
  qris?: string;
}

export interface StoryItem {
  year: string;
  title: string;
  description: string;
  image?: string;
}

export interface Music {
  enabled: boolean;
  src: string;
}

export interface Footer {
  title: string;
  copyright: string;
}

export interface WeddingData {
  info: WeddingInfo;

  settings: WeddingSettings;

  theme: WeddingTheme;

  guest: string;

  groom: Couple;

  bride: Couple;

  events: EventItem[];

  story: StoryItem[];

  gifts: GiftAccount[];

  gallery: string[];

  music: Music;

  footer: Footer;
}
