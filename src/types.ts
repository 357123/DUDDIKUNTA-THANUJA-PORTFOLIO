export interface Skill {
  name: string;
  category: 'Languages' | 'AI & ML' | 'Web Development' | 'Tools & Platforms';
  icon: string; // Lucide icon name
  level: number; // Percentage (e.g. 90)
  color: string; // Tailwind glow class/color
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  videoUrl: string; // Looping cinematic/project presentation video or animation
  coverImage: string;
  category: 'AI & ML' | 'Web Development' | 'Design';
  demoUrl?: string;
  githubUrl?: string;
  hasInteractiveSandbox?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  grade?: string;
  details: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  type: 'Recommendation' | 'Hackathon' | 'Certification';
  issuer: string;
  date: string;
  description: string;
  link?: string;
}
