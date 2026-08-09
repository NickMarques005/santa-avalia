export interface ToolbarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  wrap?: boolean;
  grow?: boolean;
  children: React.ReactNode;
  spacingContent?: boolean;
}
