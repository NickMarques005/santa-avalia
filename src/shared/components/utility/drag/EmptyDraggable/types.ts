import { IconType } from "react-icons";

export interface EmptyDraggableProps {
  title?: string;
  description?: string;
  icon?: IconType;
  color?: string;
  size?: "default" | "large";
  className?: string;
}
