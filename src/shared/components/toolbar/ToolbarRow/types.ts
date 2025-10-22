export interface ToolbarRowProps extends React.HTMLAttributes<HTMLDivElement> {
  spacingContent?: boolean; // Se true, aplica justify-content: space-between
  children: React.ReactNode;
}