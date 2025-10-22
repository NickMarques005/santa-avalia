export interface EventMemberGroupControlsProps {
  onAdd: () => void;
  onAction: (action: string) => void;
  addLabel?: string;
  isOrganizerControls?: boolean;
};