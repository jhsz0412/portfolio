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
};

export type Project = {
  title: string;
  description: string;
  images: string[];
  tech: string[];
  category?: string;
  links?: ProjectLink;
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
