import { UIHorizontalAlignment } from "@/shared/types/ui/placement.types";

export interface BuilderQuestionFieldInlineImageProps {
  imageUrl?: string;
  alignment?: UIHorizontalAlignment;
  width?: number;
  height?: number;
  aspectRatio?: number;
  caption?: string;
  onAlignmentChange?: (alignment: UIHorizontalAlignment) => void;
  onWidthChange?: (width: number) => void;
  onHeightChange?: (height: number) => void;
  onCaptionChange?: (caption: string) => void;
  onImageChange?: (file: File) => void;
  onImageRemove?: () => void;
  onResizeComplete?: (width: number, height: number) => void;
  maxContainerWidth?: number | string;
  uploading?: boolean;
  className?: string;
}