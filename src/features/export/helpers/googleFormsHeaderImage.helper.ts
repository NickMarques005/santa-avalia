import { triggerDownload } from "@/shared/lib/export/drivers/csvDriver";
import type { FormWithSections } from "@/shared/types/form-builder/form-builder-import.types";

// Mesma regra do back (`mapFormToGoogleForm`): só banner com URL pública vai pro Google.
export const hasPublicBanner = (form: FormWithSections) => !!form.header?.bannerUrl?.startsWith("https://");

// Tamanho recomendado pelo Google Forms pra imagem de cabeçalho (4:1).
const HEADER_WIDTH = 1600;
const HEADER_HEIGHT = 400;

const loadImage = (url: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });

/**
 * Baixa o banner recortado (centro, tipo `object-fit: cover`) em 1600×400,
 * pronto pra "Personalizar tema → Cabeçalho" do Google Forms. Se o canvas não
 * puder ler a imagem (CORS), abre a original numa aba nova.
 */
export async function downloadGoogleFormsHeaderImage(url: string, title: string): Promise<void> {
  try {
    const img = await loadImage(url);
    const canvas = document.createElement("canvas");
    canvas.width = HEADER_WIDTH;
    canvas.height = HEADER_HEIGHT;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas indisponível");

    const scale = Math.max(HEADER_WIDTH / img.naturalWidth, HEADER_HEIGHT / img.naturalHeight);
    const sourceWidth = HEADER_WIDTH / scale;
    const sourceHeight = HEADER_HEIGHT / scale;
    ctx.drawImage(
      img,
      (img.naturalWidth - sourceWidth) / 2,
      (img.naturalHeight - sourceHeight) / 2,
      sourceWidth,
      sourceHeight,
      0,
      0,
      HEADER_WIDTH,
      HEADER_HEIGHT,
    );

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
    if (!blob) throw new Error("Falha ao gerar a imagem");

    const safeName = title.trim().replace(/[\\/:*?"<>|]+/g, "").slice(0, 80) || "formulario";
    triggerDownload(blob, `cabecalho-${safeName}.jpg`);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
