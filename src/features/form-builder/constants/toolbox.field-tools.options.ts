import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { BuilderToolboxCategoryType } from "./toolbox.categories.options";
import { LuAlignLeft, LuCalendar, LuChartBarBig, LuChevronDown, LuCircleDot, LuClock, LuHash, LuMail, LuPenTool, LuSquareCheck, LuStar, LuText, LuUpload } from "react-icons/lu";
import { BsUiChecksGrid, BsUiRadiosGrid } from "react-icons/bs";
import { IconType } from "react-icons";

export interface FieldToolItem {
  type: FormQuestionType;
  label: string;
  description?: string;
  icon: IconType;
  category: BuilderToolboxCategoryType;
}

export const BUILDER_TOOLBOX_FIELD_TOOLS: FieldToolItem[] = [
// Texto
{
  type: "short_text",
  label: "Texto Curto",
  description: "Resposta breve",
  icon: LuText,
  category: "text"
}, {
  type: "long_text",
  label: "Texto Longo",
  description: "Parágrafo",
  icon: LuAlignLeft,
  category: "text"
},
// Escolha
{
  type: "multiple_choice",
  label: "Múltipla Escolha",
  description: "Única resposta",
  icon: LuCircleDot,
  category: "choice"
}, {
  type: "checkboxes",
  label: "Caixas de Seleção",
  description: "Múltiplas respostas",
  icon: LuSquareCheck,
  category: "choice"
}, {
  type: "dropdown",
  label: "Lista Suspensa",
  description: "Menu dropdown",
  icon: LuChevronDown,
  category: "choice"
},
// Avaliação
{
  type: "linear_scale",
  label: "Escala Linear",
  description: "0 a 10",
  icon: LuChartBarBig,
  category: "evaluation"
}, {
  type: "rating",
  label: "Avaliação por Estrelas",
  description: "1 a 5 estrelas",
  icon: LuStar,
  category: "evaluation"
},
// Grades
{
  type: "multiple_choice_grid",
  label: "Grade de Escolha",
  description: "Matriz única",
  icon: BsUiRadiosGrid,
  category: "grids"
}, {
  type: "checkbox_grid",
  label: "Grade de Caixas",
  description: "Matriz única",
  icon: BsUiChecksGrid,
  category: "grids"
},
// Tempo
{
  type: "date",
  label: "Data",
  description: "Seletor de data",
  icon: LuCalendar,
  category: "time"
}, {
  type: "time",
  label: "Hora",
  description: "Seletor de hora",
  icon: LuClock,
  category: "time"
},
// Avançado
{
  type: "email",
  label: "E-mail",
  description: "Endereço de e-mail",
  icon: LuMail,
  category: "advanced"
}, {
  type: "number",
  label: "Número",
  description: "Valor numérico",
  icon: LuHash,
  category: "advanced"
}, {
  type: "file_upload",
  label: "Upload de Arquivo",
  description: "Anexar arquivos",
  icon: LuUpload,
  category: "advanced"
}, {
  type: "signature",
  label: "Assinatura",
  description: "Assinatura digital",
  icon: LuPenTool,
  category: "advanced"
}];