export interface PaperCardProps {
  item: PaperCardItem;
  index: number;
  isSelected: boolean;
  videoRef: (el: HTMLVideoElement | null) => void;
  videoVisible: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  style?: React.CSSProperties;
  className?: string;
  animate?: object;
  initial?: object;
  custom?: number;
}