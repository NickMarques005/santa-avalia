import { IconType } from "react-icons";

export interface ImagePreviewWrapperProps {
  src: string;
  alt?: string;
  square?: boolean;
  overlayText?: string;
  overlayIcon?: IconType;
  onClick?: () => void;
  className?: string;
}