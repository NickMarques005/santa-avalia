import { ReactNode } from "react";

interface PreviewSlotBaseProps {
  aspectRatio: string;
  label?: string;
  children?: ReactNode;
  className?: string;
}

// Com imagem o alt é obrigatório
interface PreviewSlotImageProps extends PreviewSlotBaseProps {
  src: string;
  alt: string;
}

interface PreviewSlotPlaceholderProps extends PreviewSlotBaseProps {
  src?: undefined;
  alt?: string;
}

export type PreviewSlotProps = PreviewSlotImageProps | PreviewSlotPlaceholderProps;
