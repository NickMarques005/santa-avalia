import { IconType } from "react-icons";

export type DirectionFlag = "d" | "r" | "b" | "w";

export type TransportMode = {
  label: string;
  icon: IconType;
  directionFlag: DirectionFlag;
};