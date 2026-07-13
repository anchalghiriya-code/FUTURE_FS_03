export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface Testimonial {
  author: string;
  role: string;
  text: string;
  rating: number;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export interface PitchAngle {
  title: string;
  benefit: string;
  impact: string;
}

export interface SeoKeyword {
  keyword: string;
  volume: string;
  difficulty: 'Low' | 'Medium' | 'High';
  intent: 'Transactional' | 'Informational' | 'Navigational';
}

export interface SeoData {
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  targetLocation: string;
  keywords: SeoKeyword[];
}

export interface BusinessProfile {
  id: 'cafe' | 'gym' | 'spa';
  name: string;
  tagline: string;
  description: string;
  ownerName: string;
  ownerRole: string;
  aboutStory: string;
  heroImage: string;
  themeColor: string; // e.g. "amber" | "emerald" | "rose"
  contact: ContactInfo;
  services: ServiceItem[];
  testimonials: Testimonial[];
  painPoints: string[];
  pitchAngles: PitchAngle[];
  seo: SeoData;
}

export interface ObjectionOption {
  text: string;
  isCorrect: boolean;
  scoreDelta: number;
  feedback: string;
}

export interface Objection {
  id: string;
  question: string;
  context: string;
  options: ObjectionOption[];
}

export interface SimulationHistoryEntry {
  question: string;
  selectedAnswer: string;
  feedback: string;
  scoreDelta: number;
}

export interface PitchTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  pitchScript: string;
}
