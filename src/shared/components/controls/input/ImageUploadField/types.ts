import { IconType } from "react-icons";

export type ImageUploadFieldVariant = "red" | "blue" | "black";

export interface ImageUploadFieldProps {
  previewUrl: string | null;
  uploading?: boolean;
  onSelectImage: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveImage?: () => void;
  // chamado com o arquivo solto (drag-and-drop) — se omitido, o drop fica
  // desabilitado (sem feedback visual de arrastar)
  onDropFile?: (file: File) => void;
  disabled?: boolean;
  // altura do box, em px — a largura é `size * aspectRatio`
  size?: number;
  // largura/altura do box (1 = quadrado, padrão). Ex: 4/3 deixa o box
  // um pouco retangular (mais largo que alto).
  aspectRatio?: number;
  // tema de cor do uploader — mesmo vocabulário de cor usado no resto do
  // app (vermelho/azul/preto); padrão red pra preservar o visual atual.
  variant?: ImageUploadFieldVariant;
  placeholderIcon?: IconType;
  placeholderText?: string;
  uploadingText?: string;
  alt?: string;
  accept?: string;
  className?: string;
}
