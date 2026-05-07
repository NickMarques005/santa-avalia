export interface BaseLoaderProps {
  size?: number;
  color?: string;
  loading?: boolean;
  className?: string;
  style?: React.CSSProperties;
  showLabel?: boolean;
  label?: string;
  labelClassName?: string;
  labelColor?: string;
  labelFontSize?: string | number;
}