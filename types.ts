export interface LoveCoupon {
  id: string;
  title: string;
  description: string;
  isRedeemed: boolean;
  redeemedAt?: string;
  iconName: string;
  bgGradient: string;
  promoCode: string;
}

export interface DailyNote {
  id: string;
  text: string;
  category: "شوق" | "غزل" | "مضحك" | "عام" | "تحدي";
  isRevealed: boolean;
}

export interface SharedSong {
  id: string;
  title: string;
  artist: string;
  url: string; // audio source link, e.g. Youtube or soundcloud or standard file
  mood: string;
  notes?: string;
  sender: string;
}

export interface WishStar {
  id: string;
  text: string;
  sender: string;
  x: number; // percentage width (0-100)
  y: number; // percentage height (0-100)
  size: number; // star size class/px
  timestamp: string;
}
