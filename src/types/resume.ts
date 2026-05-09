export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  github: string;
  photo?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
  highlights: string[];
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
  category: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link: string;
  github: string;
  startDate: string;
  endDate: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiry: string;
  credentialId: string;
  link: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  templateId: string;
  themeColor: string;
  fontFamily: string;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  premium: boolean;
  popular: boolean;
  new: boolean;
  colors: string[];
}

export const TEMPLATE_CATEGORIES = [
  'All',
  'ATS Professional',
  'Executive Luxury',
  'Modern Minimal',
  'Developer',
  'Creative Designer',
  'Startup',
  'Elegant',
  'Corporate',
  'AI Futuristic',
  'Neon Tech',
] as const;

export const DEFAULT_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    github: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  templateId: 'professional-clean',
  themeColor: '#4f46e5',
  fontFamily: 'Inter',
};

export type BuilderStep = 
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'templates';

export const BUILDER_STEPS: { key: BuilderStep; label: string; icon: string }[] = [
  { key: 'personal', label: 'Personal Info', icon: 'User' },
  { key: 'summary', label: 'Summary', icon: 'FileText' },
  { key: 'experience', label: 'Experience', icon: 'Briefcase' },
  { key: 'education', label: 'Education', icon: 'GraduationCap' },
  { key: 'skills', label: 'Skills', icon: 'Zap' },
  { key: 'projects', label: 'Projects', icon: 'FolderOpen' },
  { key: 'certifications', label: 'Certifications', icon: 'Award' },
  { key: 'templates', label: 'Templates', icon: 'Layout' },
];
