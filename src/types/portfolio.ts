export interface ProjectMetric {
  label: string;
  value: string;
  delta?: string;
  description: string;
  status?: 'pass' | 'optimal' | 'warning' | 'alert';
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Local AI' | 'Systems & Graphics' | 'Evaluation & Infra';
  description: string;
  technologies: string[];
  metrics: ProjectMetric[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  architectureDetails: string[];
  whereItFails: {
    edgeCase: string;
    impact: string;
    mitigationOrStatus: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  skills: string[];
  verifiableMetrics: {
    label: string;
    value: string;
  }[];
}

export interface SkillCategory {
  title: string;
  badge: string;
  description: string;
  skills: {
    name: string;
    depth: 'Production' | 'Core Competency' | 'Systems Integration';
    details: string;
  }[];
}

export interface EducationInfo {
  institution: string;
  degree: string;
  focus: string;
  gpa: string;
  period: string;
  location: string;
  highlights: string[];
  memberships: string[];
}
