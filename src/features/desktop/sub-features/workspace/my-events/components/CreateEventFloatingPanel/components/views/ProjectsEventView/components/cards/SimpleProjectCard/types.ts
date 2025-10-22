export interface SimpleProjectCardProps {
  id: string;
  name: string;
  onChange: (value: string) => void;
  onRemove: () => void;
}