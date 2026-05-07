export interface ImagePlaceholderProps {
  onImageSelect: (dataUrl: string, file: File) => void;
  accept?: string;
  maxSizeInMB?: number;
  dragText?: string;
  clickText?: string;
  hintText?: string;
  icon?: ReactNode;
  iconSize?: number;
  iconColor?: string;
  className?: string;
  style?: React.CSSProperties;
}