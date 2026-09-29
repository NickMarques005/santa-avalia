import type { IconType } from "react-icons";
import {
  LuCircleHelp,
  LuHeading1,
  LuImage,
  LuLayers,
} from "react-icons/lu";
import { BUILDER_TOOLBOX_FIELD_TOOLS } from "@/features/form-builder/constants/toolbox.field-tools.options";
import type { FormBuilderDragPreviewItem } from "@/features/form-builder/types/awareness.types";

const TOOLBOX_FIELD_ICON_BY_TYPE = new Map(
  BUILDER_TOOLBOX_FIELD_TOOLS.map((tool) => [tool.type as string, tool.icon]),
);

// Ícone do card de preview por `kind` — reaproveita o MESMO mapeamento
// ícone×tipo já usado na sidebar de campos (toolbox) e no dropdown de troca
// de tipo de questão, tanto pro caso "toolbox-field" (`id` carrega o
// `fieldType`) quanto pra uma questão já existente sendo arrastada
// (`item.fieldType`, ver builderDragPreview.helpers.ts) — nunca um ícone
// genérico de "questão" quando o tipo real é conhecido (nunca serializamos
// o ícone em si no awareness, só o tipo — ver BuilderDndProvider.tsx).
export function getDragPreviewIcon(item: FormBuilderDragPreviewItem): IconType {
  if (item.kind === "toolbox-field") {
    return TOOLBOX_FIELD_ICON_BY_TYPE.get(item.id) ?? LuCircleHelp;
  }
  if (item.kind === "question" && item.fieldType) {
    return TOOLBOX_FIELD_ICON_BY_TYPE.get(item.fieldType) ?? LuCircleHelp;
  }
  switch (item.kind) {
    case "section":
      return LuLayers;
    case "question":
      return LuCircleHelp;
    case "image":
      return LuImage;
    case "title-description":
      return LuHeading1;
    default:
      return LuCircleHelp;
  }
}
