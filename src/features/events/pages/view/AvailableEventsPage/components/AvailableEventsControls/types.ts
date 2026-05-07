import { CategoryItem } from "@/shared/types/controls/category.types";

export interface AvailableEventsControlsProps {
  categories: CategoryItem[];
  selectedCategory: string;
  setSelectedCategory: (v: string) => void;
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  filteredCount: number;
  className?: string;
}