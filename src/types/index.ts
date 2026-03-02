export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  url: string;
  platforms: string[];
  techStack: string[];
  features: string[];
  gradient: string;
  accentColor: "blue" | "purple" | "cyan" | "pink" | "green";
}

export interface TechItem {
  name: string;
  category: string;
}

export interface NavLink {
  label: string;
  href: string;
}
