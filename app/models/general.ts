export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  path: string;
}

export interface SkillCategory {
  id: number;
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  image: string;
}