import { useCallback, useState } from "react";

export interface GeolocationCoords {
  lat: number;
  lng: number;
}

// navigator.geolocation é nativo do browser — sem chave/API paga, funciona
// em qualquer navegador moderno (com permissão do usuário).
export function useCurrentGeolocation() {
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const locate = useCallback((): Promise<GeolocationCoords | null> => {
    if (!navigator.geolocation) {
      setError("Geolocalização não é suportada neste navegador.");
      return Promise.resolve(null);
    }

    setIsLocating(true);
    setError(null);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          resolve({ lat: position.coords.latitude, lng: position.coords.longitude });
        },
        (err) => {
          setIsLocating(false);
          setError(err.message || "Não foi possível obter sua localização.");
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 10_000 },
      );
    });
  }, []);

  return { locate, isLocating, error };
}

export default useCurrentGeolocation;
