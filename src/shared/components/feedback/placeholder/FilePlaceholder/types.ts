export interface FilePlaceholderProps {
  onFileSelect: (files: File[]) => void;
  accept?: string;
  maxSizeInMB?: number;
  dragText?: string;
  clickText?: string;
  hintText?: string;
  icon?: ReactNode;
  iconSize?: number;
  iconColor?: string;
  multiple?: boolean;
  className?: string;
  style?: React.CSSProperties;
}