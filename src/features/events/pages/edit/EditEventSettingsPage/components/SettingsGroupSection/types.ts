import { SettingsViewType } from "../../../../../types/edit/settings.view.types";

export interface SettingsGroupSectionProps {
  onNavigate: (view: SettingsViewType) => void;
  // filtro opcional de grupos visíveis — usado pela aba Configurações do
  // Evento em Andamento (RDN §5.2), que só expõe um subconjunto. Ausente =
  // mostra todos os grupos (comportamento padrão do Edit).
  visibleGroups?: SettingsViewType[];
}