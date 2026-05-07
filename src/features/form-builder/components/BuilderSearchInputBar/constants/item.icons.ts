import { IconType } from "react-icons";
import { LuCircleHelp, LuImage, LuLayers } from "react-icons/lu";
import { MdTitle } from "react-icons/md";

// Mapeamento de tipos para ícones
export const BUILDER_SEARCH_ITEM_TYPE_ICONS: Record<string, IconType> = {
    section: LuLayers,
    question: LuCircleHelp,
    "title-description": MdTitle,
    image: LuImage,
};