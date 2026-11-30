import { IconType } from "react-icons";
import { LuCircleHelp, LuImage, LuVideo } from "react-icons/lu";
import { MdOutlineTitle } from "react-icons/md";
import { BUILDER_TOOLBOX_FIELD_TOOLS } from "@form-builder-feature/constants/toolbox.field-tools.options";
import { FormFieldSummary } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

// Espelha getContentIcon (form-builder/helpers/form/formContent.helper.ts),
// mas pro shape leve de resumo (FormFieldSummary) usado fora do builder —
// não carrega o FormContent inteiro (QuestionStructure completo), só o
// discriminante de tipo necessário pra escolher o ícone do chip.
export function getFormFieldSummaryIcon(field: FormFieldSummary): IconType {
  if (field.contentType === "question") {
    const toolConfig = BUILDER_TOOLBOX_FIELD_TOOLS.find(
      (tool) => tool.type === field.questionType,
    );
    return toolConfig?.icon ?? LuCircleHelp;
  }
  if (field.contentType === "title-description") return MdOutlineTitle;
  if (field.contentType === "image") return LuImage;
  if (field.contentType === "video") return LuVideo;
  return LuCircleHelp;
}

function getFormFieldSummaryTypeLabel(field: FormFieldSummary): string {
  if (field.contentType === "question") {
    const toolConfig = BUILDER_TOOLBOX_FIELD_TOOLS.find(
      (tool) => tool.type === field.questionType,
    );
    return toolConfig?.label ?? "Questão";
  }
  if (field.contentType === "title-description") return "Título e descrição";
  if (field.contentType === "image") return "Imagem";
  if (field.contentType === "video") return "Vídeo";
  return "Campo";
}

// Texto pro title/tooltip do chip — não aparece como label fixo no card
// (só ícone mesmo), mas ajuda a identificar o campo no hover: título próprio
// (quando preenchido) prefixado pelo tipo, mais os marcadores mostrados
// visualmente no chip (obrigatória/pontuação) por extenso.
export function getFormFieldSummaryLabel(field: FormFieldSummary): string {
  const typeLabel = getFormFieldSummaryTypeLabel(field);
  const parts = [field.title?.trim() ? `${typeLabel}: ${field.title.trim()}` : typeLabel];
  if (field.isRequired) parts.push("Obrigatória");
  if (field.hasScoring) parts.push("Com pontuação");
  return parts.join(" • ");
}

export default getFormFieldSummaryIcon;
