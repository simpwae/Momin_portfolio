import type { LucideIcon } from "lucide-react";

export interface Project {
  slug: string;
  title: string;
  company: string;
  year: string;
  description: string;
  tags: readonly string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Service {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
}

export interface StackItem {
  name: string;
  featured?: boolean;
}
