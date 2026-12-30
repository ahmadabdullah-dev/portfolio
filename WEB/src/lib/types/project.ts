import type { PaginationParams } from "./common";

export interface ProjectDto {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description?: string | null;
  imageUrl?: string | null;
  repositoryUrl?: string | null;
  liveUrl?: string | null;
  technologies: string[];
  isFeatured: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt?: string | null;
}

export interface AddProjectDto {
  title: string;
  slug: string;
  summary: string;
  description?: string | null;
  image?: File | null;
  repositoryUrl?: string | null;
  liveUrl?: string | null;
  technologies: string[];
  isFeatured: boolean;
  displayOrder: number;
}

export interface UpdateProjectDto {
  id: string;
  title?: string;
  slug?: string;
  summary?: string;
  description?: string | null;
  image?: File;
  repositoryUrl?: string | null;
  liveUrl?: string | null;
  technologies?: string[];
  isFeatured?: boolean;
  displayOrder?: number;
}

export interface ProjectQueryParams extends PaginationParams {
  isFeatured?: boolean;
}
