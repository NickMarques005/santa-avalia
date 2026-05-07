import { LuSettings2, LuStar, LuType } from "react-icons/lu";
import { FaRegCircleCheck } from "react-icons/fa6";
import { MdGrid3X3 } from "react-icons/md";
import { TbHourglassLow } from "react-icons/tb";
import { IconType } from "react-icons";

export type BuilderToolboxCategoryType = "text" | "choice" | "evaluation" | "grids" | "time" | "advanced";

export interface Category {
  id: BuilderToolboxCategoryType;
  label: string;
  icon?: IconType;
}

export const BUILDER_TOOLBOX_CATEGORIES: Category[] = [{
  id: "text",
  label: "Texto",
  icon: LuType
}, {
  id: "choice",
  label: "Escolha",
  icon: FaRegCircleCheck
}, {
  id: "evaluation",
  label: "Avaliação",
  icon: LuStar
}, {
  id: "grids",
  label: "Grades",
  icon: MdGrid3X3
}, {
  id: "time",
  label: "Tempo",
  icon: TbHourglassLow
}, {
  id: "advanced",
  label: "Avançado",
  icon: LuSettings2
}];