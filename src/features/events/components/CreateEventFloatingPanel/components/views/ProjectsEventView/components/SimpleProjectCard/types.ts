export interface SimpleProjectCardProps {
  id: string;
  name: string;
  leaderName?: string;
  onChange: (value: string) => void;
  onLeaderChange: (value: string) => void;
  onRemove: () => void;
}