import React from "react";
import { EditEventSocketProvider } from "@/features/events/subfeatures/edit/contexts/EditEventSocketContext";
import { EditEventSettingsProvider } from "@/features/events/subfeatures/edit/contexts/EditEventSettingsContext";
import { EditEventInfoProvider } from "@/features/events/subfeatures/edit/contexts/EditEventInfoContext";
import { InfoEditingPresenceProvider } from "@/features/events/subfeatures/edit/contexts/InfoEditingPresenceContext";
import { ResourcesCollaborationProvider } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { EditEventPublicationProvider } from "@/features/events/subfeatures/edit/contexts/EditEventPublicationContext";
import { EditEventLifecycleProvider } from "@/features/events/subfeatures/edit/contexts/EditEventLifecycleContext";
import { EditEventAddMembersProvider } from "@/features/events/subfeatures/edit/contexts/EditEventAddMembersContext";
import { EditEventCreateDisciplineProvider } from "@/features/events/subfeatures/edit/contexts/EditEventCreateDisciplineContext";
import { EditEventDisciplineDetailProvider } from "@/features/events/subfeatures/edit/contexts/EditEventDisciplineDetailContext";
import { AddDisciplineTemplatesProvider } from "@/features/events/subfeatures/edit/contexts/AddDisciplineTemplatesContext";
import { EditEventCreateFormProvider } from "@/features/events/subfeatures/edit/contexts/EditEventCreateFormContext";
import { EditEventFormDetailProvider } from "@/features/events/subfeatures/edit/contexts/EditEventFormDetailContext";
import { AlterFormLinkedProjectsProvider } from "@/features/events/subfeatures/edit/contexts/AlterFormLinkedProjectsContext";
import { EditEventCreateProjectProvider } from "@/features/events/subfeatures/edit/contexts/EditEventCreateProjectContext";
import { EditEventProjectDetailProvider } from "@/features/events/subfeatures/edit/contexts/EditEventProjectDetailContext";
import { LinkProjectDisciplinesProvider } from "@/features/events/subfeatures/edit/contexts/LinkProjectDisciplinesContext";
import { LinkProjectFormsProvider } from "@/features/events/subfeatures/edit/contexts/LinkProjectFormsContext";
import { EditFormAssignmentProvider } from "@/features/events/subfeatures/edit/contexts/EditFormAssignmentContext";
import { LinkDisciplineProjectsProvider } from "@/features/events/subfeatures/edit/contexts/LinkDisciplineProjectsContext";
import { EditEventSessionSettingsProvider } from "@/features/events/subfeatures/edit/contexts/EditEventSessionSettingsContext";
import { CollaborationEnabledProvider } from "@/shared/hooks/collaboration/CollaborationEnabledContext";
import { isPresenceEnabled } from "@/features/events/helpers/presenceSetting.helper";
import { EditEventProviderGroupProps } from "./types";

// Grupo de providers escopado à rota de edição do evento — reúne os contextos de edição
// que precisam ficar disponíveis para todas as sub-páginas de edição de evento.
// Ordem de aninhamento:
// 1. EditEventSocketProvider — mais alto, sincroniza o cache via socket (room event:{id})
// 2. EditEventSettingsProvider — form de EventSettings
// 3. EditEventInfoProvider — form + estado do EventInfoEditFloatingPanel
// 3.1 InfoEditingPresenceProvider — presença de colaboração do domínio "info"
//     (ver RDN Colaboração Tempo Real). Montado aqui (não na página, como em
//     Sessões) porque precisa cobrir tanto EditEventInfoPage quanto
//     EventInfoEditFloatingPanel (renderizado por CurrentEventEditPanelsGroup,
//     irmão da página roteada em CurrentEventEditStructure, não descendente
//     dela) — ambos precisam consumir o mesmo contexto.
// 3.2 ResourcesCollaborationProvider — presença de colaboração do domínio
//     "resources" (Projetos/Disciplinas/Forms — RDN Colaboração Tempo Real,
//     Fase D). Mesmo motivo de 3.1: EditCurrentEvent{Project,Discipline,Form}
//     SidebarPanel são renderizados por CurrentEventEditPanelsGroup, irmãos
//     da página roteada (EditEventResourcesPages/*), não descendentes —
//     precisa cobrir os dois.
// 4. EditEventPublicationProvider — estado + ações de publish/unpublish (sempre com confirmação)
// 5. EditEventLifecycleProvider — duplicar/arquivar/desarquivar/excluir/congelar (idem)
// 6. EditEventAddMembersProvider — estado do painel de Adicionar Membros
// 7. EditEventCreateDisciplineProvider — estado do painel de criação em lote de disciplinas (RDN 3.1)
// 8. EditEventDisciplineDetailProvider — estado do painel de editar 1 disciplina já existente
// 9. AddDisciplineTemplatesProvider — estado do painel de Adicionar Templates de Disciplina
// 10. EditEventCreateFormProvider — estado do painel de criação de form (em branco/template, RDN 3.2 Fase B)
// 11. EditEventFormDetailProvider — estado do painel de editar 1 form já existente
// 12. AlterFormLinkedProjectsProvider — estado do painel "Alterar Vinculações" (lado Form)
// 13. EditEventCreateProjectProvider — estado do painel de criação de projeto
// 14. EditEventProjectDetailProvider — estado do painel de editar 1 projeto já existente
// 15. LinkProjectDisciplinesProvider — estado do painel "Anexar Disciplinas"
// 16. LinkProjectFormsProvider — estado do painel "Vincular Formulário" (lado Projeto)
// 17. EditFormAssignmentProvider — estado do painel "Editar Vinculação" de 1 FormAssignment
// 18. LinkDisciplineProjectsProvider — estado do painel "Anexar a Projetos" (lado Disciplina)
// 19. EditEventSessionSettingsProvider — estado do painel de Configurações de Sessões (sessionMode)

export const EditEventProviderGroup: React.FC<EditEventProviderGroupProps> = ({
  children,
}) => {
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const presenceEnabled = isPresenceEnabled(currentEvent?.event?.settings, "edit");

  return (
    <CollaborationEnabledProvider value={presenceEnabled}>
    <EditEventSocketProvider>
      <EditEventSettingsProvider>
        <EditEventInfoProvider>
          <InfoEditingPresenceProvider eventId={eventId}>
            <ResourcesCollaborationProvider eventId={eventId}>
              <EditEventPublicationProvider>
                <EditEventLifecycleProvider>
                  <EditEventAddMembersProvider>
                    <EditEventCreateDisciplineProvider>
                      <EditEventDisciplineDetailProvider>
                        <AddDisciplineTemplatesProvider>
                          <EditEventCreateFormProvider>
                            <EditEventFormDetailProvider>
                              <AlterFormLinkedProjectsProvider>
                                <EditEventCreateProjectProvider>
                                  <EditEventProjectDetailProvider>
                                    <LinkProjectDisciplinesProvider>
                                      <LinkProjectFormsProvider>
                                        <EditFormAssignmentProvider>
                                          <LinkDisciplineProjectsProvider>
                                            <EditEventSessionSettingsProvider>
                                              {children}
                                            </EditEventSessionSettingsProvider>
                                          </LinkDisciplineProjectsProvider>
                                        </EditFormAssignmentProvider>
                                      </LinkProjectFormsProvider>
                                    </LinkProjectDisciplinesProvider>
                                  </EditEventProjectDetailProvider>
                                </EditEventCreateProjectProvider>
                              </AlterFormLinkedProjectsProvider>
                            </EditEventFormDetailProvider>
                          </EditEventCreateFormProvider>
                        </AddDisciplineTemplatesProvider>
                      </EditEventDisciplineDetailProvider>
                    </EditEventCreateDisciplineProvider>
                  </EditEventAddMembersProvider>
                </EditEventLifecycleProvider>
              </EditEventPublicationProvider>
            </ResourcesCollaborationProvider>
          </InfoEditingPresenceProvider>
        </EditEventInfoProvider>
      </EditEventSettingsProvider>
    </EditEventSocketProvider>
    </CollaborationEnabledProvider>
  );
};

EditEventProviderGroup.displayName = "EditEventProviderGroup";
