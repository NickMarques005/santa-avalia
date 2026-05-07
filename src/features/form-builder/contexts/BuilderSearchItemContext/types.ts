import { ReactNode } from "react";
import { BuilderSearchResultItem } from "../../types/builder-search.types";

export interface BuilderSearchItemContextValue {
  // Estado
  isSearchOpen: boolean;
  searchQuery: string;
  searchResults: BuilderSearchResultItem[];
  isSearching: boolean;

  // Ações
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  setSearchQuery: (query: string) => void;
  performSearch: () => void;
  clearSearch: () => void;
  selectSearchResult: (result: BuilderSearchResultItem) => void;
}

export interface BuilderSearchItemProviderProps {
  children: ReactNode;
}
