import { PublicProjectItemData } from "@/features/projects/types/project.item.types";

export interface AllProjectsGridProps {
  projects: PublicProjectItemData[];
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isSearchActive?: boolean;
}