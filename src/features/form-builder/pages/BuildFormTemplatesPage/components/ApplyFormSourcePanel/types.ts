import type { FormHeader, FormSection } from "@/shared/types/form/form.types";
import type { FormThemeColor } from "@/shared/types/form/form-theme.types";
import type { FormSettings } from "@/shared/types/form/form-settings.types";

// Um form inteiro pronto para aplicar no form aberto (template ou Google Form).
export interface ApplyFormSource {
  kind: "template" | "google";
  title: string;
  sections: FormSection[];
  header?: FormHeader;
  themeColor?: FormThemeColor;
  settings?: FormSettings;
}

export type ApplyFormSourceMode = "append" | "replace";

export interface ApplyFormSourcePanelProps {
  // null fecha o painel.
  source: ApplyFormSource | null;
  onClose: () => void;
  onApplied?: (mode: ApplyFormSourceMode) => void;
}
