import { ReactNode } from "react";
import type {
  SessionAssignableProjectGroup,
  SessionFormAssignmentItem,
} from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface ProjectAssignableGroupCardProps {
  group: SessionAssignableProjectGroup;
  renderAssignment: (item: SessionFormAssignmentItem) => ReactNode;
  // Affordance de drag do header (sidebar, "designar projeto inteiro") ou
  // botão equivalente no modo lista — o card em si não decide qual.
  headerTrailingSlot?: ReactNode;
  // Faixa horizontal no topo do card — mesma ideia do
  // FormAssignmentSessionCard.topHandleSlot, pro handle de "arrastar
  // projeto inteiro" em telas estreitas.
  topHandleSlot?: ReactNode;
  defaultExpanded?: boolean;
  // true quando todos os assignments do grupo já têm sessão designada — só
  // faz sentido nas instâncias da sidebar (SessionAssignableSidebar); dentro
  // de uma SessionColumn seria sempre true por definição (os itens ali já
  // pertencem à sessão), então o caller não passa nesse caso.
  isFullyAssigned?: boolean;
  // Ação "remover todos os formulários deste projeto NESTA sessão" — só
  // passada pela instância dentro de uma SessionColumn (o caller já sabe
  // qual sessão). Outras sessões desse mesmo projeto não são afetadas.
  // Ausente na sidebar (não há sessão pra escopar a remoção ali).
  onRemoveAllInSession?: () => void;
  isRemovingAllInSession?: boolean;
  className?: string;
  // true nas instâncias renderizadas dentro do board de edição (SessionColumn
  // em modo edição, sidebar de designação) — nesses casos o header já tem
  // suas próprias ações via headerTrailingSlot (handle de drag), então o
  // ActionDropdown de navegação ("Ver Projeto") não é renderizado.
  isEditMode?: boolean;
}
