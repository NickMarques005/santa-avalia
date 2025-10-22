export interface ActivityFeedStatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  variant: "primary" | "danger" | "warning" | "neutral";
}