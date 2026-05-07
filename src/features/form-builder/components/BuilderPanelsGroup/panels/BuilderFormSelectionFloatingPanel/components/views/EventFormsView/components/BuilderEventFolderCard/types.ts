export interface BuilderEventFolderCardProps {
  eventId?: string;
  eventName: string;
  eventImage?: string;
  formsCount: number;
  isExpanded: boolean;
  className?: string;
  onToggle: () => void;
}
