import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";
import { getSectionContent } from "@/features/form/types/form.types";
import {
  isFormImage,
  isFormQuestion,
  isFormTitleDescription,
  isFormVideo,
  type FormContent,
} from "@/features/form/types/form-content.types";
import {
  questionHasFileConfig,
  questionHasGrid,
  questionHasLinearScale,
  questionHasOptions,
  questionHasRating,
  type QuestionValidationConfig,
} from "@/features/form/types/form-question-config.types";
import { builderFieldTypeSelectDropdownOptions } from "@/features/form-builder/constants/builderFieldTypeSelectDropdown.options";
import type {
  CsvExportPayload,
  ExportColumn,
  ExportRow,
  ExportSheet,
  XlsxExportPayload,
} from "@/shared/lib/export";
import { buildExportFilename, buildMetaRow } from "@/shared/lib/export";
import { XlsxThemeId } from "@/shared/lib/export/types";

const QUESTION_TYPE_LABELS = Object.fromEntries(
  builderFieldTypeSelectDropdownOptions.map((option) => [option.value, option.label]),
) as Record<string, string>;

const CONTENT_TYPE_LABELS: Record<FormContent["type"], string> = {
  question: "Pergunta",
  "title-description": "Título e Descrição",
  image: "Imagem",
  video: "Vídeo",
};

const FORM_COLUMNS: ExportColumn[] = [
  { key: "section", label: "Seção", width: 24 },
  { key: "order", label: "Ordem", width: 8 },
  { key: "contentType", label: "Tipo de Conteúdo", width: 18 },
  { key: "questionType", label: "Tipo de Pergunta", width: 22 },
  { key: "text", label: "Pergunta / Título", width: 40 },
  { key: "description", label: "Descrição", width: 32 },
  { key: "required", label: "Obrigatória", width: 12 },
  { key: "options", label: "Opções", width: 40 },
  { key: "allowOther", label: "Permite \"Outro\"", width: 14 },
  { key: "grid", label: "Grade (linhas × colunas)", width: 32 },
  { key: "scale", label: "Escala", width: 26 },
  { key: "weight", label: "Peso / Pontuação", width: 18 },
  { key: "validation", label: "Validação", width: 32 },
];

const summarizeValidation = (validation?: QuestionValidationConfig): string => {
  if (!validation) return "—";

  if ("category" in validation) {
    if (validation.category === "text" && validation.textOperator) {
      return `Texto ${validation.textOperator} "${validation.textValue ?? ""}"`;
    }
    if (validation.category === "length" && validation.lengthOperator) {
      return `${validation.lengthOperator} = ${validation.lengthValue ?? "—"}`;
    }
    if (validation.category === "regex" && validation.regexOperator) {
      return `Regex ${validation.regexOperator} /${validation.regexPattern ?? ""}/`;
    }
    return "—";
  }
  if ("minDate" in validation || "maxDate" in validation) {
    return `Entre ${validation.minDate ?? "—"} e ${validation.maxDate ?? "—"}`;
  }
  if ("minTime" in validation || "maxTime" in validation) {
    return `Entre ${validation.minTime ?? "—"} e ${validation.maxTime ?? "—"}`;
  }
  if ("min" in validation || "max" in validation) {
    return `Entre ${validation.min ?? "—"} e ${validation.max ?? "—"}`;
  }
  if ("minSelections" in validation || "maxSelections" in validation) {
    return `${validation.minSelections ?? 0}–${validation.maxSelections ?? "∞"} seleções`;
  }
  if ("requireAllRows" in validation) {
    return validation.requireAllRows ? "Exige todas as linhas" : "—";
  }
  return "—";
};

const buildContentRow = (
  content: FormContent,
  sectionLabel: string,
): ExportRow => {
  const base: ExportRow = {
    section: sectionLabel,
    order: content.order + 1,
    contentType: CONTENT_TYPE_LABELS[content.type],
    questionType: "—",
    text: "—",
    description: "—",
    required: "—",
    options: "—",
    allowOther: "—",
    grid: "—",
    scale: "—",
    weight: "—",
    validation: "—",
  };

  if (isFormTitleDescription(content)) {
    return { ...base, text: content.title, description: content.description ?? "—" };
  }

  if (isFormImage(content)) {
    return {
      ...base,
      text: content.title ?? "—",
      description: content.description ?? content.caption ?? "—",
    };
  }

  if (isFormVideo(content)) {
    return {
      ...base,
      text: content.title ?? "—",
      description: content.description ?? content.video?.caption ?? "—",
    };
  }

  if (isFormQuestion(content)) {
    const row: ExportRow = {
      ...base,
      questionType: QUESTION_TYPE_LABELS[content.questionType] ?? content.questionType,
      text: content.question,
      description: content.description ?? "—",
      required: content.isRequired ? "Sim" : "Não",
      weight: content.weight?.enabled ? `${content.weight.maxPoints} pts` : "—",
      validation: summarizeValidation(content.validation),
    };

    if (questionHasOptions(content)) {
      row.options = content.options.map((o) => o.label).join(" | ") || "—";
      row.allowOther = content.optionsConfig?.allowOther ? "Sim" : "Não";
    }

    if (questionHasGrid(content)) {
      row.grid = `${content.grid.rows.join(", ")} × ${content.grid.cols.join(", ")}`;
    }

    if (questionHasLinearScale(content)) {
      const { min, max, minLabel, maxLabel } = content.scale;
      row.scale = `${min}${minLabel ? ` (${minLabel})` : ""} a ${max}${maxLabel ? ` (${maxLabel})` : ""}`;
    }

    if (questionHasRating(content)) {
      row.scale = `1 a ${content.scale.max} estrelas`;
    }

    if (questionHasFileConfig(content)) {
      row.description = `${row.description !== "—" ? `${row.description} — ` : ""}Até ${content.fileConfig.maxFiles} arquivo(s), ${content.fileConfig.maxSizeMB}MB`;
    }

    return row;
  }

  return base;
};

interface BuildSheetOptions {
  form: FormWithSections;
  sheetName?: string;
}

export const buildFormSheet = ({ form, sheetName }: BuildSheetOptions): ExportSheet => {
  const rows = form.sections.flatMap((section) => {
    const sectionLabel = section.title || `Seção ${section.order + 1}`;
    return getSectionContent(section).map((content) => buildContentRow(content, sectionLabel));
  });

  return {
    name: sheetName ?? form.title.slice(0, 31) ?? "Formulário",
    columns: FORM_COLUMNS,
    rows,
    metaRow: buildMetaRow(rows.length),
    freezeHeader: true,
  };
};

export const buildFormsXlsxPayload = (
  forms: FormWithSections[],
  context?: string,
  theme?: XlsxThemeId,
): XlsxExportPayload => ({
  filename: buildExportFilename({ entity: "formularios", context }),
  sheets: forms.map((form, index) =>
    buildFormSheet({ form, sheetName: form.title || `Formulário ${index + 1}` }),
  ),
  theme,
  meta: { subject: "Estrutura de Formulários" },
});

export const buildFormsCsvPayload = (
  forms: FormWithSections[],
  options?: { context?: string },
): CsvExportPayload => {
  if (forms.length === 1) {
    return {
      filename: buildExportFilename({ entity: "formulario", context: forms[0].title }),
      sheet: buildFormSheet({ form: forms[0] }),
      delimiter: ";",
      encoding: "utf-8-bom",
    };
  }

  // CSV não tem o conceito de múltiplas abas — combina tudo numa única
  // planilha, com uma coluna extra identificando o formulário de origem.
  const combinedRows = forms.flatMap((form) =>
    buildFormSheet({ form }).rows.map((row) => ({ formulario: form.title, ...row })),
  );

  return {
    filename: buildExportFilename({ entity: "formularios", context: options?.context }),
    sheet: {
      name: "Formulários",
      columns: [{ key: "formulario", label: "Formulário", width: 30 }, ...FORM_COLUMNS],
      rows: combinedRows,
      metaRow: buildMetaRow(combinedRows.length),
      freezeHeader: true,
    },
    delimiter: ";",
    encoding: "utf-8-bom",
  };
};
