export interface SocialLink {
  id: 'youtube' | 'facebook' | 'instagram' | 'website';
  label: string;
  url: string;
}

export interface CreatorConfig {
  /** ক্রিয়েটরের নাম */
  name: string;
  /** নামের নিচের ছোট পরিচিতি */
  tagline: string;
  /** বিস্তারিত পরিচিতি */
  bio: string;
  /** এক কাপ চায়ের দাম (টাকায়) */
  price: number;
  /** দ্রুত বেছে নেওয়ার কাপ সংখ্যা */
  cupPresets: number[];
  /** বিকাশ পার্সোনাল বা মার্চেন্ট নম্বর */
  bkash: string;
  /** বিকাশ নম্বরের ধরন */
  bkashType: 'Personal' | 'Merchant';
  /** WhatsApp নম্বর (দেশের কোডসহ, যেমন: 8801614015088; না চাইলে খালি রাখুন) */
  whatsapp: string;
  /** আপনার ছবি (public/images/avatar.jpg) */
  avatarUrl: string;
  /** Bangla QR লোগো */
  banglaQrLogoUrl: string;
  /** আপনার Bangla QR কোড ছবি */
  banglaQrUrl: string;
  /** সোশ্যাল লিংক (ফাঁকা রাখলে দেখাবে না) */
  socialLinks: SocialLink[];
  /** ঐচ্ছিক: সবার জন্য যাচাইকৃত তালিকা দেখাতে Supabase তথ্য দিন */
  supabaseUrl: string;
  supabaseKey: string;
}

// GitHub-এ লঞ্চ করার পর শুধু এই ফাইলটি বদলেই আপনার তথ্য আপডেট করতে পারবেন।
export const CREATOR_CONFIG: CreatorConfig = {
  name: 'মজনু',
  tagline: 'সহজ বাংলায় ভিডিও বানাই',
  bio: 'আমি সহজ বাংলায় ভিডিও বানাই। কোনো ভিডিও কাজে লাগলে এক কাপ চা খাওয়াতে পারেন। আপনার এক কাপ চা-ই পরের ভিডিওর জ্বালানি।',
  price: 50,
  cupPresets: [1, 2, 4, 10],
  bkash: '01614015088',
  bkashType: 'Personal',
  whatsapp: '',
  avatarUrl: './images/avatar.jpg',
  banglaQrLogoUrl: './images/bangla-qr-logo.png',
  banglaQrUrl: './images/bangla-qr.png',
  socialLinks: [],
  supabaseUrl: '',
  supabaseKey: '',
};
