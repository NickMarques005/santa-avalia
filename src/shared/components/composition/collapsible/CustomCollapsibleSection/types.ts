
export interface CustomCollapsibleSectionProps {
  titleContent: React.ReactNode;
  extraContent?: React.ReactNode;
  collapsibleContent: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
  onToggle?: (isExpanded: boolean) => void;
  collapsibleContentClassName?: string;
  headerClassName?: string;
}