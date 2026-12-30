export interface SocialLinks {
  github?: string;
  linkedin: string;
  twitter?: string;
  email: string;
  phone?: string;
  location: string;
  website?: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  avatarUrl: string;
  title: string;
  tagline: string;
  bio: string;
  aboutDetails: {
    overview: string;
    strengths: string[];
    philosophy: string;
    journey: string;
  };
  location: string;
  availability: 'Available for Hire' | 'Open to Projects' | 'Busy';
  socials: SocialLinks;
  stats: {
    experienceYears: number;
    projectsCompleted: number;
    totalStars: number;
    contributions: number;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  featured: boolean;
  category: 'Mobile' | 'Web' | 'Full Stack' | 'Cloud/API' | 'Open Source';
  tags: string[];
  starsCount?: number;
  forksCount?: number;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
  updatedAt?: string;
  keyFeatures?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyLogo?: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  type: 'Full-time' | 'Contract' | 'Internship' | 'Freelance';
  summary: string;
  highlights: string[];
  techStack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  gpaOrHonors?: string;
  details?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  badgeIcon?: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  iconName?: string;
  category: 'Mobile' | 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'Tools & Methods';
  yearsExp?: number;
}

export interface PortfolioData {
  profile: UserProfile;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  skills: SkillItem[];
  lastSyncedAt?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
