import { DynamicImage } from "../image/image.types";

export interface Discipline {
  id: string;
  image?: DynamicImage;
  name: string;
  description?: string;
  isTemplate?: boolean;
}

export interface DisciplineItem {
  id: string;
  imageUrl?: string;
  description?: string;
  name: string;
}