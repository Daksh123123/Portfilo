export type AccentColor = 'cyan' | 'emerald' | 'violet' | 'amber';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'web' | 'gaming' | 'tools' | 'ai';
  description: string;
  architectureHighlights: string[];
  techStack: string[];
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
  starsCount: number;
  imageBgGradient: string;
  iconName: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: 'Work' | 'Education' | 'Project' | 'Achievement';
  location: string;
  description: string;
  achievements: string[];
  skillsUsed: string[];
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export interface TerminalCommand {
  command: string;
  output: string | string[];
}
