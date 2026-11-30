// html2canvas-pro (~430 KB) só é baixado na hora da primeira captura, não no boot do app.
import {
  activateSnapshotRenderTarget,
  deactivateSnapshotRenderTarget,
} from "./snapshot/snapshotRenderTargetController";

const JPEG_QUALITY = 0.8;
// Metade da resolução original (880x560) — a thumbnail nunca é exibida em
// cards tão largos, então o pixel extra só custava upload/storage à toa.
const OUTPUT_WIDTH_PX = 440;
const OUTPUT_HEIGHT_PX = 280; // reduz custo de upload; suficiente pra thumbnail
const OUTPUT_ASPECT_RATIO = OUTPUT_WIDTH_PX / OUTPUT_HEIGHT_PX;
// Teto de largura da captura bruta (antes do crop) — o alvo tem largura fixa
// (ver `FormSnapshotRenderTarget`), isso é só uma trava de segurança contra
// resoluções de captura desnecessariamente grandes.
const MAX_CAPTURE_WIDTH_PX = 1100;

/**
 * Captura uma versão limpa (read-only, sem ferramentas de edição) do form
 * como um JPEG de aspect ratio fixo (440x280), sempre a partir do topo.
 *
 * Fonte da captura: `FormSnapshotRenderTarget`, um container fora da
 * viewport, montado sob demanda com o estado ATUAL do form (via
 * `activateSnapshotRenderTarget` — lê o store Zustand na hora, sem depender
 * de save). Isso substitui a captura direta do canvas de edição, que
 * herdava a posição de scroll do usuário e estados visuais de edição
 * (drag handles, hover, toolbox) na thumbnail.
 *
 * Retorna `null` (não lança) se o alvo não estiver montado — quem chama
 * decide se tenta de novo depois; uma captura ausente não deve nunca
 * quebrar o fluxo de publish/autosave que a dispara.
 *
 * Junto com o blob, retorna um `contentHash` (SHA-256 dos pixels crus do
 * canvas final, não do JPEG já comprimido — evita depender do encoder ser
 * determinístico) — quem chama usa isso pra saber se essa captura é
 * pixel-idêntica à última confirmada e pular o upload/versão nova nesse
 * caso (ver `checkpoint.helpers.ts`). Necessário porque o recorte final
 * (`cropToOutputAspectRatio`) só mostra o TOPO do form — uma mudança em
 * seções fora desse recorte não altera a imagem final, mesmo que o
 * conteúdo do form como um todo tenha mudado.
 */
export async function captureFormSnapshotBlob(): Promise<{ blob: Blob; contentHash: string; imagesComplete: boolean } | null> {
  const target = await activateSnapshotRenderTarget();
  if (!target) {
    console.warn(
      "[captureFormSnapshot] Alvo de captura não encontrado no DOM — pulando.",
    );
    return null;
  }

  try {
    const { default: html2canvas } = await import("html2canvas-pro");
    const sourceCanvas = await html2canvas(target, {
      backgroundColor: "#ffffff",
      scale: Math.min(1, MAX_CAPTURE_WIDTH_PX / target.clientWidth || 1),
      useCORS: true,
      logging: false,
      // O alvo é `position:fixed` fora da viewport — sem isso, o clone
      // interno do html2canvas pode deslocar a captura pelo scroll atual
      // da janela.
      scrollX: 0,
      scrollY: 0,
      x: 0,
      y: 0,
    });

    const outputCanvas = cropToOutputAspectRatio(sourceCanvas);
    const contentHash = await hashCanvasPixels(outputCanvas);

    const blob = await new Promise<Blob | null>((resolve) => {
      outputCanvas.toBlob((b) => resolve(b), "image/jpeg", JPEG_QUALITY);
    });
    if (!blob) return null;

    return { blob, contentHash, imagesComplete: !target.hasAttribute("data-images-incomplete") };
  } catch (error) {
    console.warn("[captureFormSnapshot] Falha ao capturar snapshot:", error);
    return null;
  } finally {
    deactivateSnapshotRenderTarget();
  }
}

/** Hash SHA-256 (hex) dos pixels crus do canvas — determinístico pro mesmo conteúdo visual, independente de reencode JPEG. */
async function hashCanvasPixels(canvas: HTMLCanvasElement): Promise<string> {
  const ctx = canvas.getContext("2d");
  const pixels = ctx?.getImageData(0, 0, canvas.width, canvas.height).data;
  const digest = await crypto.subtle.digest("SHA-256", pixels?.buffer ?? new ArrayBuffer(0));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Recorta o canvas capturado pro aspect ratio fixo da thumbnail (estilo
 * `object-fit: cover`), já que o alvo é scrollável e sua altura varia com
 * a quantidade de seções do form. Corta as laterais quando a fonte é mais
 * larga que o alvo; corta a base (mantendo o topo — título/cabeçalho do
 * form) quando a fonte é mais alta.
 */
function cropToOutputAspectRatio(
  sourceCanvas: HTMLCanvasElement,
): HTMLCanvasElement {
  const sourceAspectRatio = sourceCanvas.width / sourceCanvas.height;

  let sx = 0;
  const sy = 0;
  let sWidth = sourceCanvas.width;
  let sHeight = sourceCanvas.height;

  if (sourceAspectRatio > OUTPUT_ASPECT_RATIO) {
    sWidth = sourceCanvas.height * OUTPUT_ASPECT_RATIO;
    sx = (sourceCanvas.width - sWidth) / 2;
  } else if (sourceAspectRatio < OUTPUT_ASPECT_RATIO) {
    sHeight = sourceCanvas.width / OUTPUT_ASPECT_RATIO;
  }

  const outputCanvas = document.createElement("canvas");
  outputCanvas.width = OUTPUT_WIDTH_PX;
  outputCanvas.height = OUTPUT_HEIGHT_PX;

  const ctx = outputCanvas.getContext("2d");
  ctx?.drawImage(
    sourceCanvas,
    sx,
    sy,
    sWidth,
    sHeight,
    0,
    0,
    OUTPUT_WIDTH_PX,
    OUTPUT_HEIGHT_PX,
  );

  return outputCanvas;
}
