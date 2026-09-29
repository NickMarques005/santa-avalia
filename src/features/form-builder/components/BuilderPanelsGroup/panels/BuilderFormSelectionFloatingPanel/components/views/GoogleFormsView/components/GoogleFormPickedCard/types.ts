export interface GoogleFormPickedCardProps {
  id: string;
  name: string;
  thumbnailUrl?: string;
  onRemove: () => void;
  className?: string;
}
