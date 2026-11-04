import { useCallback } from "react";

const STORAGE_KEY = "santa-avalia:video-volume";

interface SavedVolume {
  volume: number;
  muted: boolean;
}

const read = (): SavedVolume | null => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedVolume>;
    if (typeof parsed.volume !== "number" || parsed.volume < 0 || parsed.volume > 1 || typeof parsed.muted !== "boolean") return null;
    return { volume: parsed.volume, muted: parsed.muted };
  } catch {
    return null;
  }
};

const write = (value: SavedVolume) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // armazenamento bloqueado (janela privada, cota): o volume só deixa de ser lembrado
  }
};

/**
 * Volume e "mudo" lembrados entre os vídeos (e visitas) neste navegador: `apply` ajusta um `<video>` recém-montado
 * ao último valor salvo e `remember` grava o valor atual (chame no `onVolumeChange`). Nunca falha sem localStorage.
 */
export const useRememberedVolume = () => {
  const apply = useCallback((video: HTMLVideoElement) => {
    const saved = read();
    if (!saved) return;
    video.volume = saved.volume;
    video.muted = saved.muted;
  }, []);

  const remember = useCallback((video: HTMLVideoElement) => {
    write({ volume: video.volume, muted: video.muted });
  }, []);

  return { apply, remember };
};
