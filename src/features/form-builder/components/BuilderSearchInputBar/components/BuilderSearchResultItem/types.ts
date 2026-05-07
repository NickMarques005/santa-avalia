import { BuilderSearchResultItem as SearchResult } from "@/features/form-builder/types/builder-search.types";

export interface BuilderSearchResultItemProps {
  result: SearchResult;
  onClick: (result: SearchResult) => void;
  isActive?: boolean;
}