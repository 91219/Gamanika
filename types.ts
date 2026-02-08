
export enum NewsCategory {
  POLITICS = 'రాజకీయాలు',
  NATIONAL = 'జాతీయ',
  INTERNATIONAL = 'అంతర్జాతీయ',
  BUSINESS = 'బిజినెస్',
  SPORTS = 'క్రీడలు',
  TECHNOLOGY = 'టెక్నాలజీ',
  ISLAMIC = 'ఇస్లామిక్',
  OPINION = 'అభిప్రాయం',
  LATEST = 'తాజా వార్తలు'
}

export interface NewsPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  category: NewsCategory;
  tags: string[];
  author: string;
  publishDate: string;
  views: number;
  isPublished: boolean;
  isFeatured: boolean;
  metaTitle?: string;
  metaDescription?: string;
}

export interface SiteSettings {
  siteName: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  footerAbout: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    facebook: string;
    twitter: string;
    youtube: string;
    whatsapp: string;
  };
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'editor';
}
