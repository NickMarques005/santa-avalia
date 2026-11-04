export interface VideoFileMetadata {
  durationSec: number;
  width: number;
  height: number;
}

/**
 * Lê duração e dimensões de um `File` de vídeo pelo próprio navegador (`<video>` com object URL), sem enviar nada.
 * Serve de pré-checagem de UX: quem decide é o servidor. Rejeita se o navegador não consegue decodificar o arquivo
 * (codec não suportado, arquivo corrompido) ou se nada responde em `timeoutMs`.
 */
export const readVideoMetadata = (file: File, timeoutMs = 10_000): Promise<VideoFileMetadata> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    let settled = false;

    const finish = (action: () => void) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(url);
      action();
    };

    const timer = window.setTimeout(() => finish(() => reject(new Error("Não foi possível ler o vídeo."))), timeoutMs);

    video.preload = "metadata";
    video.muted = true;
    video.onloadedmetadata = () => {
      // Lê antes do `finish`: ele chama `video.load()`, que zera a duração.
      const { duration, videoWidth, videoHeight } = video;
      finish(() => {
        if (!Number.isFinite(duration)) return reject(new Error("Não foi possível ler a duração do vídeo."));
        resolve({ durationSec: duration, width: videoWidth, height: videoHeight });
      });
    };
    video.onerror = () => finish(() => reject(new Error("Este navegador não consegue abrir o vídeo. Tente exportá-lo em MP4 (H.264).")));
    video.src = url;
  });
