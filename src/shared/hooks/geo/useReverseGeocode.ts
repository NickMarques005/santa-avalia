import { useEffect, useRef, useState } from "react";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";

interface NominatimReverseResponse {
  display_name?: string;
}

const NOMINATIM_REVERSE_URL = "https://nominatim.openstreetmap.org/reverse";

interface UseReverseGeocodeOptions {
  debounceMs?: number;
}

// Reverse geocoding via Nominatim (OpenStreetMap). Debounce por chave "lat:lng" (não pelo objeto
// {lat,lng} em si — um novo objeto a cada render do consumidor resetaria o
// debounce a cada render, não só quando o ponto muda de verdade).
export function useReverseGeocode(
  lat: number | null,
  lng: number | null,
  { debounceMs = 600 }: UseReverseGeocodeOptions = {},
) {
  const pointKey = lat != null && lng != null ? `${lat}:${lng}` : "";
  const debouncedKey = useDebouncedValue(pointKey, debounceMs);
  const [address, setAddress] = useState<string | null>(null);
  const [isResolving, setIsResolving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    abortRef.current?.abort();

    if (!debouncedKey) {
      setAddress(null);
      setIsResolving(false);
      setError(null);
      return;
    }

    const [latStr, lngStr] = debouncedKey.split(":");
    const controller = new AbortController();
    abortRef.current = controller;
    setIsResolving(true);
    setError(null);

    const url = `${NOMINATIM_REVERSE_URL}?format=json&lat=${latStr}&lon=${lngStr}`;

    fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } })
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao buscar endereço");
        return res.json() as Promise<NominatimReverseResponse>;
      })
      .then((data) => setAddress(data.display_name ?? null))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Não foi possível encontrar o endereço para esse ponto.");
        setAddress(null);
      })
      .finally(() => setIsResolving(false));

    return () => controller.abort();
  }, [debouncedKey]);

  return { address, isResolving, error };
}

export default useReverseGeocode;
