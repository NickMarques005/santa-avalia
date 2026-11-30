import React from "react";
import type {
  CollaborationActor,
  CollaborationEntry,
} from "@/shared/types/collaboration/collaboration.types";

// Recursos (Projetos/Disciplinas/Forms) — três tipos de entidade editável,
// exatamente o exemplo usado na própria RDN de Colaboração (§3.1) pra
// justificar um domínio único ("resources") discriminado por targetType, em
// vez de um domínio por sub-aba.
export type ResourceTargetType =
  | "project-field"
  | "discipline-field"
  | "form-field";

// Edição de Recursos é toda baseada em painel/modal (RetractableSidebar),
// nunca inline campo-a-campo como em Sessões — um único submit cobre
// nome/descrição/etc de uma vez (ver EditCurrentEvent*SidebarPanel). Por
// isso o campo é "info" (painel principal de edição) na maioria dos casos;
// "responsibles" cobre o painel leve dedicado só a responsáveis acadêmicos
// de Disciplina (EditDisciplineResponsiblesFloatingPanel), que edita um
// campo específico via um painel diferente do principal. "team" é o
// equivalente pro painel leve dedicado só à equipe de Projeto
// (EditProjectTeamFloatingPanel).
export type ResourceField = "info" | "responsibles" | "team";

// Alias sobre o tipo genérico — mesma decisão já tomada em
// SessionEditingEntry (RDN §8): nomes locais da feature, sem duplicar o
// shape.
export type ResourceCollaborationEntry = CollaborationEntry<
  ResourceTargetType,
  ResourceField
>;

export interface ResourcesCollaborationContextValue {
  // Entradas de outros usuários agrupadas por objectId (project/discipline/
  // form.id) — nunca inclui o próprio usuário (filtrado em useCollaboration).
  entriesByObject: Map<string, ResourceCollaborationEntry[]>;
  // Outros usuários (exclui o autor) com pelo menos 1 entry ativa em
  // Recursos agora (qualquer entidade, qualquer painel aberto).
  otherActiveActors: CollaborationActor[];
  // O próprio usuário atual tem pelo menos 1 entry ativa em Recursos agora.
  isSelfActive: boolean;
  announceStart: (
    targetType: ResourceTargetType,
    objectId: string,
    field?: ResourceField,
  ) => void;
  announceStop: (objectId: string) => void;
}

export interface ResourcesCollaborationProviderProps {
  children: React.ReactNode;
  eventId: string | null;
}
