import { UIHorizontalAlignment } from "@/shared/types/ui/placement.types";

export interface InlineImageFieldProps {
  imageUrl?: string;
  alignment?: UIHorizontalAlignment;
  width?: number;
  aspectRatio?: number;
  caption?: string;
  onAlignmentChange?: (alignment: UIHorizontalAlignment) => void;
  onWidthChange?: (width: number) => void;
  onCaptionChange?: (caption: string) => void;
  onImageChange?: (imageDataUrl: string) => void;
  onImageRemove?: () => void;
  maxContainerWidth?: number;
  showCaption?: boolean;
  className?: string;
}