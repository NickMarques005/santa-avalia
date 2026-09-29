import { useEffect, useRef, useState } from "react";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";

export interface AddressSearchResult {
  label: string;
  lat: number;
  lng: number;
}

interface NominatimSearchItem {
  display_name: string;
  lat: string;
  lon: string;
}

const NOMINATIM_SEARCH_URL = "https://nominatim.openstreetmap.org/search";

interface UseAddressSearchOptions {
  minLength?: number;
  debounceMs?: number;
}

// Busca de endereço via Nominatim (OpenStreetMap) — API pública e gratuita,
// sem chave. A política de uso do Nominatim pede no máx. ~1 req/s e
// desencoraja autocomplete agressivo, por isso o debounce e o cancelamento
// da busca anterior a cada novo termo.
export function useAddressSearch(
  query: string,
  { minLength = 3, debounceMs = 500 }: UseAddressSearchOptions = {},
) {
  const debouncedQuery = useDebouncedValue(query, debounceMs);
  const [results, setResults] = useState<AddressSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    abortRef.current?.abort();

    if (trimmed.length < minLength) {
      setResults([]);
      setIsSearching(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setIsSearching(true);
    setError(null);

    const url = `${NOMINATIM_SEARCH_URL}?format=json&addressdetails=0&limit=5&q=${encodeURIComponent(trimmed)}`;

    fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } })
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao buscar endereço");
        return res.json() as Promise<NominatimSearchItem[]>;
      })
      .then((data) => {
        setResults(
          data.map((item) => ({
            label: item.display_name,
            lat: Number(item.lat),
            lng: Number(item.lon),
          })),
        );
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Não foi possível buscar o endereço.");
        setResults([]);
      })
      .finally(() => setIsSearching(false));

    return () => controller.abort();
  }, [debouncedQuery, minLength]);

  return { results, isSearching, error };
}

export default useAddressSearch;
