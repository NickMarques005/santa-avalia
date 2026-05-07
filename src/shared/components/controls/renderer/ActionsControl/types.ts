import { IconType } from "react-icons";

export interface Action {
  id: string;
  label: string;
  icon: IconType;
  actionKey: string;
}

export interface ActionsControlProps {
  actions: Action[];
  onAction: (actionKey: string) => void;
  className?: string;
  themeClassName?: string;
}