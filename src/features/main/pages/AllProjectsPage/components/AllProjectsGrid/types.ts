import { PublicProjectItemData } from "@/shared/types/features/project/project.item.types";

export interface AllProjectsGridProps {
  projects: PublicProjectItemData[];
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isSearchActive?: boolean;
}