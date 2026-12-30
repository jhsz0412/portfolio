import type { LucideIcon } from "lucide-react";

export type SectionId =
  | "home"
  | "about"
  | "services"
  | "projects"
  | "tech-stack"
  | "hire-me";

export type NavItem = {
  label: string;
  id: SectionId;
  cta?: boolean;
};

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
};

export type Experience = {
  company: string;
  type: string;
  position: string;
  period: string;
  duration: string;
  location?: string;
  description: string;
  skills: string[];
};

export type ProjectLink = {
  live?: string;
  repo?: string;
  frontendRepo?: string;
  backendRepo?: string;
  demo?: string;
  documentation?: string;
};

export type ProjectScreenshot = {
  src: string;
  title: string;
  category: string;
  caption: string;
};

export type CaseStudyItem = {
  title: string;
  description: string;
};

export type ProjectCaseStudy = {
  overview?: string;
  objectives?: string[];
  users?: string[];
  businessChallenges?: string[];
  solution?: string;
  features?: CaseStudyItem[];
  modules?: CaseStudyItem[];
  workflows?: { title: string; description?: string; steps: string[] }[];
  architecture?: { description: string; layers?: CaseStudyItem[] };
  technology?: Partial<Record<"frontend" | "backend" | "database" | "infrastructure" | "tools", CaseStudyItem[]>>;
  engineering?: string[];
  security?: string[];
  challenges?: { challenge: string; solution: string }[];
  contributions?: string[];
  businessValue?: string[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  industry: string;
  images: ProjectScreenshot[];
  tech: string[];
  category?: string;
  type?: string;
  role?: string;
  timeline?: string;
  visibility?: "public" | "private" | "confidential";
  status?: "in-development" | "completed" | "archived";
  featured?: boolean;
  demoOnRequest?: boolean;
  links?: ProjectLink;
  caseStudy?: ProjectCaseStudy;
};

export type Education = {
  school: string;
  degree: string;
  year: string;
  remarks: string;
};

export type Profile = {
  name: string;
  firstName: string;
  lastName: string;
  shortRole: string;
  roles: string[];
  location: string;
  availability: string;
  summary: string;
  about: string[];
  resume: string;
  email: string;
};
