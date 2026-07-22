/**
 * Types and interfaces for Nanmaran N's portfolio application.
 */

export interface Skill {
  name: string;
  category: 'Programming' | 'Web' | 'Mobile' | 'Database' | 'Tools' | 'Soft Skills';
  level: number; // 0 to 100
  yearsOfExp?: number;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  achievements: string[];
  iconName: string;
}

export interface Internship {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  deliveryTime: string;
  technologies: string[];
  basePrice: string;
  features: string[];
}
