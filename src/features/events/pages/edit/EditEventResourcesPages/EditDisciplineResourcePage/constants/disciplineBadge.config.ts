import { IconType } from "react-icons";
import { LuBox, LuWandSparkles } from "react-icons/lu";

export const getDisciplineTypeLabel = (isTemplate?: boolean): string =>
  isTemplate ? "Template" : "Personalizada";

export const getDisciplineTypeIcon = (isTemplate?: boolean): IconType =>
  isTemplate ? LuBox : LuWandSparkles;