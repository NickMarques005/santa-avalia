import { TemplateVisibility } from "@/features/templates/types/template-base.types";

// Totalmente controlado (sem useFormContext embutido) — assim dá pra
// reaproveitar em qualquer form (discipline/form/report), cada um com sua
// própria lib/estado de form, sem acoplar TemplateSettingsSection a
// react-hook-form especificamente.
export interface TemplateSettingsSectionProps {
  // visibility persistida no template (baseline) — usada só pra calcular o
  // gating de promoção (canPromoteToShared/Global já vêm calculados a partir
  // dela). visibilityDraft é a escolha local no PillSelectGroup, que só vira
  // uma chamada de promoção de verdade quando o form for salvo.
  visibility: TemplateVisibility;
  visibilityDraft: TemplateVisibility;
  onVisibilityChange: (visibility: TemplateVisibility) => void;
  tags: string[];
  onTagsChange: (tags: string[]) => void;
  isEditableByOthers: boolean;
  onIsEditableByOthersChange: (value: boolean) => void;
  usageCount: number;
  lastUsedAt?: string | null;
  // gates vindos de templatePermission.helper.ts — quem usa a section decide
  // com base no template + usuário atual.
  canEditSettings: boolean;
  canPromoteToShared: boolean;
  canPromoteToGlobal: boolean;
  className?: string;
}
