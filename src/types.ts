export interface ProjectItem {
  number: string;
  title: string;
  description: string;
  category: 'web' | 'utility' | 'brand' | 'all';
  link: string;
  techStack: string[];
  colorBorder?: string;
}

export interface CoreStrength {
  icon: string;
  title: string;
  description: string;
}

export interface TechCategory {
  categoryNumber: string;
  title: string;
  description: string;
  iconType: string;
  badges: string[];
}

export interface RoboticsProject {
  title: string;
  description: string;
  icon: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
}

export interface AITool {
  name: string;
  subtitle: string;
  iconName: string;
  color: string;
  tag: string;
}

export interface PromptItem {
  id: string;
  number: string;
  title: string;
  tags: string;
  content: string;
}

export interface ResourceLink {
  title: string;
  description: string;
  url: string;
}

export type ThemeAccentKey = 'emerald' | 'cyan' | 'violet' | 'amber' | 'rose';

export interface ThemeAccent {
  name: string;
  key: ThemeAccentKey;
  primary: string;
  text: string;
  border: string;
  bgGlow: string;
  badgeBg: string;
  accentHex: string;
}
