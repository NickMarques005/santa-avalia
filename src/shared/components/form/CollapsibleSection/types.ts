export interface CollapsibleSectionProps {
  title: string;
  description?: string;
  icon?: string;
  iconSize?: number;
  defaultExpanded?: boolean;
  children: React.ReactNode;
  smallContent?: React.ReactNode;
}