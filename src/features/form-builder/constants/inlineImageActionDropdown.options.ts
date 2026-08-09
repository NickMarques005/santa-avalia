import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  LuAlignCenter,
  LuAlignLeft,
  LuAlignRight,
  LuRefreshCw,
  LuTrash2,
  LuType,
} from "react-icons/lu";

export type InlineImageActionType =
  | "align-left"
  | "align-center"
  | "align-right"
  | "change"
  | "remove"
  | "add-caption";

export const inlineImageActionDropdownOptions: ActionDropdownOption<InlineImageActionType>[] =
  [
    // Alinhamentos
    {
      value: "align-left",
      label: "Alinhar à esquerda",
      icon: LuAlignLeft,
      variant: "default",
    },
    {
      value: "align-center",
      label: "Alinhar ao centro",
      icon: LuAlignCenter,
      variant: "default",
    },
    {
      value: "align-right",
      label: "Alinhar à direita",
      icon: LuAlignRight,
      variant: "default",
      hasBottomDivider: true,
    },
    // Ações
    {
      value: "add-caption",
      label: "Adicionar legenda",
      icon: LuType,
      variant: "default",
    },
    {
      value: "change",
      label: "Alterar imagem",
      icon: LuRefreshCw,
      variant: "default",
    },
    {
      value: "remove",
      label: "Remover imagem",
      icon: LuTrash2,
      variant: "danger",
    },
  ];
