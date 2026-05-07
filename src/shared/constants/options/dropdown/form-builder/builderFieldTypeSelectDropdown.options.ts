import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import {
  LuCalendar,
  LuChartBarBig,
  LuChevronDown,
  LuCircleDot,
  LuClock,
  LuGrid2X2,
  LuHash,
  LuMail,
  LuPenTool,
  LuSquareCheck,
  LuStar,
  LuText,
  LuTextCursorInput,
  LuUpload,
} from "react-icons/lu";

export const builderFieldTypeSelectDropdownOptions: SelectDropdownOption<FormQuestionType>[] =
  [
    // Texto
    {
      label: "Resposta curta",
      value: "short_text",
      icon: LuText,
    },
    {
      label: "Parágrafo",
      value: "long_text",
      icon: LuTextCursorInput,
    },
    {
      label: "Email",
      value: "email",
      icon: LuMail,
    },
    {
      label: "Número",
      value: "number",
      icon: LuHash,
      hasBottomDivider: true,
    },
    // Escolha
    {
      label: "Múltipla escolha",
      value: "multiple_choice",
      icon: LuCircleDot,
    },
    {
      label: "Caixas de seleção",
      value: "checkboxes",
      icon: LuSquareCheck,
    },
    {
      label: "Lista suspensa",
      value: "dropdown",
      icon: LuChevronDown,
      hasBottomDivider: true,
    },
    // Escala
    {
      label: "Escala linear",
      value: "linear_scale",
      icon: LuChartBarBig,
    },
    {
      label: "Avaliação (estrelas)",
      value: "rating",
      icon: LuStar,
      hasBottomDivider: true,
    },
    // Grade
    {
      label: "Grade de múltipla escolha",
      value: "multiple_choice_grid",
      icon: LuGrid2X2,
    },
    {
      label: "Grade de caixas de seleção",
      value: "checkbox_grid",
      icon: LuGrid2X2,
      hasBottomDivider: true,
    },
    // Data/Hora
    {
      label: "Data",
      value: "date",
      icon: LuCalendar,
    },
    {
      label: "Hora",
      value: "time",
      icon: LuClock,
      hasBottomDivider: true,
    },
    // Avançado
    {
      label: "Upload de arquivo",
      value: "file_upload",
      icon: LuUpload,
    },
    {
      label: "Assinatura",
      value: "signature",
      icon: LuPenTool,
    },
  ];
