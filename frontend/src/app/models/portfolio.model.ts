export interface ProfileInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  yearsOfExperience: number;
  tagline: string;
  bio: string;
  highlights: string[];
  keyStats: StatItem[];
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  description: string;
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  proficiency: number;
  level: string;
  icon: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  projectName: string;
  projectDescription: string;
  responsibilities: string[];
  techStack: string[];
  isCurrent: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  description: string;
  architecture: string;
  keyFeatures: string[];
  techStack: string[];
  metrics: string[];
  category: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year: string;
  highlights: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  submittedAt: string;
}
