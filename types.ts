
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  keywords: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  logo?: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  features: string[];
}
