export type AppRouteBreadcrumbSize = "sm" | "md" | "lg";

export interface AppRouteBreadcrumbProps {
  size?: AppRouteBreadcrumbSize;
  labelMap?: Record<string, string>;
  prefix?: { to: string; label: string } | null;
  separator?: React.ReactNode;
  className?: string;
}