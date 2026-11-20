import { RecentTimeGroup } from "../../../shared/types/time/time-group.types";
import { EventFolderItem } from "../../events/types/event.item.types";
import { ImportableFormItem } from "../../form/types/form.item.types";
import { FormSection, FormType } from "../../form/types/form.types";

// Formulário "só itens" — sem settings/theme/header/etc, devolvido por GET
// forms/import-items. Satisfeita tanto pelo DTO leve do backend (forms
// "own": recentes/eventos) quanto pelo Form completo (Google Forms, que já
// vem hidratado do endpoint de detalhe) — useFormFlatMapping/
// useFormQuestionsImportExecution só leem id/title/type/sections.
export interface FormWithSections {
  id: string;
  title: string;
  // Adicionado pra exportação (Parte C) — carrega a descrição do form pro
  // Google Form criado e pro cabeçalho do CSV/XLSX. Opcional pra não quebrar
  // nada que já consumia este tipo antes desse campo existir.
  description?: string;
  type: FormType | "template";
  sections: FormSection[];
  // Idem — só o banner (backend usa `header.bannerUrl` como 1º imageItem do
  // Google Form exportado, já que a Forms API não tem campo de capa/tema).
  header?: { bannerUrl?: string };
}

export interface GroupedRecentForms {
  group: RecentTimeGroup;
  label: string;
  forms: ImportableFormItem[];
}

export interface BuilderEventFolder extends EventFolderItem {
  forms: ImportableFormItem[];
}

// Origem de um form selecionado no painel de importação — forms "own" vêm
// do mock local (recent/events, gap pré-existente fora de escopo); forms
// "google" vêm do endpoint real de detalhe (RDN Google Forms §6-A).
export type FormSelectionOrigin = "own" | "google" | "template";