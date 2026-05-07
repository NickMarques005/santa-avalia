import { BuilderSearchResultItem } from "@/features/form-builder/types/builder-search.types";

export interface BuilderSearchResultsListProps {
  results: BuilderSearchResultItem[];
  onSelectResult: (result: BuilderSearchResultItem) => void;
  onClose: () => void;
  currentResultId?: string;
}