import type { AddressSearchResult } from "@/shared/hooks/geo/useAddressSearch";

export interface LocationResultsListProps {
  results: AddressSearchResult[];
  isSearching: boolean;
  onSelect: (lat: number, lng: number) => void;
}
