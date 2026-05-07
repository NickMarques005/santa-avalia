export interface UploadButtonProps {
  text?: string;
  hint?: string;
  iconNode?: ReactNode;
  iconSize?: number;
  onClick?: () => void;
  square?: boolean;
  className?: string;
}