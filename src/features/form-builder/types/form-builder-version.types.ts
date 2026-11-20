import type { FormHeader, FormSection } from "@/features/form/types/form.types";
import type { FormSettings } from "@/features/form/types/form-settings.types";
import type { FormScoringConfig } from "@/features/form/types/form-scoring.types";
import type { FormThemeConfig } from "@/features/form/types/form-theme.types";
import type { CompactCollaborator } from "@/features/user/types/user.types";

/**
 * O que é gravado quando o Form Builder captura um "checkpoint" — distinto
 * de `FormBuilderSnapshot` (form-builder-history.types.ts), que é o formato
 * do undo/redo de sessão (em memória, perdido no refresh). Uma versão é
 * persistida no backend e restaurável, decisão fechada com o usuário: novo
 * conceito paralelo ao log de auditoria (`FormBuilderActivityEntry`), que
 * segue não-restaurável.
 *
 * Não inclui `formData`/`Form` inteiro de propósito — evita persistir campos
 * de posse do servidor (`id`, `status`, `createdBy`, etc.) dentro do corpo
 * da versão.
 */
export interface FormBuilderVersionSnapshot {
  title: string;
  sections: FormSection[];
  header?: FormHeader;
  theme?: FormThemeConfig;
  settings?: FormSettings;
  scoring?: FormScoringConfig;
  /** Screenshot 1:1 desta versão — reaproveita o asset do `Form.formSnapshot` atual quando o visual não mudou, ou um upload novo quando mudou. */
  formSnapshot?: { url: string; imageId: string | null; contentHash?: string | null; sourceHash?: string | null } | null;
}

export type FormBuilderVersionTrigger = "publish" | "periodic" | "manual" | "leave";

/**
 * Linha compacta de listagem — sem `sections`/`settings`/`scoring` (corpo
 * pesado), buscados sob demanda via `fetchFormVersionApi` só quando o
 * usuário abre/restaura uma versão específica.
 */
export interface FormBuilderVersionEntry {
  id: string;
  formId: string;
  createdAt: string;
  createdBy: CompactCollaborator;
  trigger: FormBuilderVersionTrigger;
  title: string;
  label?: string;
  theme?: FormThemeConfig;
  formSnapshot?: { url: string; imageId: string | null; contentHash?: string | null; sourceHash?: string | null } | null;
}

/** Versão completa, com o corpo restaurável — resposta de `GET .../versions/:versionId`. */
export interface FormBuilderVersionDetail extends FormBuilderVersionEntry {
  snapshot: FormBuilderVersionSnapshot;
}
