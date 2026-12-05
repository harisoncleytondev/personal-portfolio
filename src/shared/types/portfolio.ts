import type { Certificates, Project, Settings, Skills } from "@prisma/client";

export type ProjectWithMedia = Project & {
  imageUrl: string | null;
};

export type SkillWithMedia = Skills & {
  imageUrl: string | null;
};

export type SettingsWithMedia = Settings & {
  cvUrl: string | null;
  ogImageUrl: string | null;
};

export interface PortfolioData {
  settings: SettingsWithMedia | null;
  projects: ProjectWithMedia[];
  skills: SkillWithMedia[];
  certificates: Certificates[];
}

export interface LoginDTO {
  username: string;
  password: string;
}

export interface ContactDTO {
  name: string;
  email: string;
  message: string;
}

export type ReorderEntityType = "project" | "skill" | "certificate";

export interface ReorderItemDTO {
  id: string;
  order: number;
}
