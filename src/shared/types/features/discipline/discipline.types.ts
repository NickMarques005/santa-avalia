import { DynamicImage } from "../image/image.types";

export interface Discipline {
  id: string;
  image?: DynamicImage;
  avatarUrl?: string;
  name: string;
  description?: string;
  isTemplate?: boolean;
}

export interface DisciplineItem {
  id: string;
  imageUrl?: string;
  avatarUrl?: string;
  description?: string;
  name: string;
}