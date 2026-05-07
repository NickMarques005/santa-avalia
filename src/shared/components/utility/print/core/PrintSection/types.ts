export interface PrintSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  pageBreakBefore?: boolean;
  pageBreakAfter?: boolean;
  avoidBreak?: boolean;
}