export interface PillDisciplineTemplateCardProps {
  id: string;
  name: string;
  avatarUrl?: string;
  description?: string;
  selectionMode?: boolean;
  selected?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  onToggleSelect?: () => void;
}
