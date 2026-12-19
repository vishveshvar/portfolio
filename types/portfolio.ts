export type Project = {
  slug: string;
  featured: boolean;
  role: string;
  technologies: string[];
  media?: {
    src: `/images/${string}`;
    alt: string;
    width: number;
    height: number;
  }[];
  githubUrl?: string;
  title: string;
  category: string;
  cover: "wave" | "type" | "aster" | `/images/${string}`;
  description: string;
  caseStudy: string;
  url?: string;
};

export type Profile = {
  email?: string;
  resume?: string;
  experience: { period: string; role: string; organisation: string }[];
  education: { period: string; course: string; institution: string }[];
  certifications: { name: string; url: string }[];
};
