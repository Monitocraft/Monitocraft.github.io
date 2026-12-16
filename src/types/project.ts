export type ProjectCategory = "software-development" | "web-development";

export type DrawerId =
  | "desktop-applications"
  | "software-tools"
  | "web-applications"
  | "websites"
  | "backend-systems";

export interface Drawer {
  id: DrawerId;
  label: string;
}

export interface Department {
  id: ProjectCategory;
  label: string;
  drawers: Drawer[];
}

export interface Project {
  id: string;
  ref: string;
  name: string;
  category: ProjectCategory;
  drawer: DrawerId;
  description: string;
  technologies: string[];
  year?: number;
  repositoryUrl?: string;
  demoUrl?: string;
  image?: string;
}