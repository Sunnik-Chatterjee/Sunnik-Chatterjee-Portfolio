export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  technologies: readonly string[];

  image?: string;
  largeImage?: string;
  largeImageWidth?: number;
  imageAlt?: string;
  githubUrl?: string;
  liveUrl?: string;

  status?: string;
  featured?: boolean;
}