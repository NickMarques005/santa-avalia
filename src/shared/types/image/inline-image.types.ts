import { UIHorizontalAlignment } from "@/shared/types/ui/placement.types";

// Configuração de dimensões da imagem
export interface ImageDimensions {
  width: number;
  height: number;
  aspectRatio: number;
}

// Dados completos da imagem inline
export interface InlineImageData {
  url: string;
  alignment: UIHorizontalAlignment;
  width?: number; // Largura customizada em pixels
  height?: number; // Altura customizada em pixels
  caption?: string;
  dimensions?: ImageDimensions; // Dimensões originais
  alt?: string;
  // publicId do Cloudinary — necessário pro backend mover de temp/ pra
  // definitivo e limpar a imagem anterior ao substituir/remover.
  imageId?: string | null;
}