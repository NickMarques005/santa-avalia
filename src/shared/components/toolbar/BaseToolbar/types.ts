export interface BaseToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode; // Pode passar quantas ToolbarRow quiser
  className?: string;
}