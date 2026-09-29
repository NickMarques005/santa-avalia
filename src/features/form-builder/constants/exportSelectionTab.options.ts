import { TabOption } from "@/shared/types/components/tab.types";
import { LuCalendar, LuClock } from "react-icons/lu";
import { FormSelectionTabType } from "./importQuestionTab.options";

// Painel de exportação em lote (Parte C) — mesmas 2 primeiras abas do painel
// de importação, sem a 3ª ("google"): aqui a origem é sempre "meus
// formulários", nunca descoberta via Google Picker (o destino Google Forms é
// escolhido depois, no rodapé). Reaproveita o tipo `FormSelectionTabType`
// (em vez de um tipo próprio) só pra poder reusar `useFormSelectionPanelBehavior`
// sem conversões — "google" nunca aparece aqui porque não está nesta lista.
export const exportSelectionTabOptions: TabOption<FormSelectionTabType>[] = [
  {
    label: "Recente",
    value: "recent",
    icon: LuClock,
  },
  {
    label: "Eventos",
    value: "events",
    icon: LuCalendar,
  },
];
