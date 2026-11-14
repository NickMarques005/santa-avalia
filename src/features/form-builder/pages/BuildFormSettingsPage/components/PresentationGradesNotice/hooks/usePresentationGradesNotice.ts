import { useFormBuilderStore } from "@/app/stores/form-builder";
import { usePresentationFormUsage } from "@/features/presentations/services/presentation.api";
import type { PresentationFormUsage } from "@/features/presentations/types/presentation.types";

const listNames = (items: PresentationFormUsage[]) => {
  const names = items.map((p) => `"${p.name}"`);
  return names.length <= 2 ? names.join(" e ") : `${names.slice(0, 2).join(", ")} e mais ${names.length - 2}`;
};

const plural = (n: number) => (n === 1 ? "apresentação" : "apresentações");

/**
 * Aviso para um formulário da biblioteca usado em apresentações. Lá ele vira uma cópia: com "Padronizar notas", a
 * cópia usa a nota máxima e o corte da apresentação; sem, mantém a escala daqui e a nota é convertida no resultado.
 * Mudar a escala aqui não altera cópias já vinculadas até a apresentação ser atualizada (PresentationFormSyncBanner).
 */
export const usePresentationGradesNotice = () => {
  const formId = useFormBuilderStore((s) => s.formData?.id);
  const formType = useFormBuilderStore((s) => s.formData?.type);
  const { data } = usePresentationFormUsage(formId, formType === "single");
  const usage = data?.data ?? [];
  if (usage.length === 0) return null;

  const synced = usage.filter((p) => p.syncFormGrades);
  const own = usage.filter((p) => !p.syncFormGrades);

  if (synced.length > 0) {
    const scales = [...new Set(synced.map((p) => (p.passingGrade != null ? `0–${p.maxGrade}, corte ${p.passingGrade}` : `0–${p.maxGrade}`)))];
    return {
      variant: "warning" as const,
      title: `Nota definida pela ${plural(synced.length)} ${listNames(synced)}`,
      description:
        `Lá, este formulário usa a nota máxima e a média da apresentação (${scales.join("; ")}), e não as daqui.` +
        (own.length ? ` Em ${listNames(own)}, vale a escala deste formulário.` : "") +
        " Mudanças aqui valem para a biblioteca e para novos vínculos; as apresentações em rascunho podem ser atualizadas pelo aviso no editor.",
    };
  }

  return {
    variant: "default" as const,
    title: `Usado na ${plural(own.length)} ${listNames(own)}`,
    description:
      "Lá vale a escala deste formulário; no resultado, a nota é convertida para a escala da apresentação. Mudanças aqui só chegam aos vínculos já feitos quando você atualiza a apresentação (aviso no editor, só em rascunho).",
  };
};
