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

// Providers da rota de edição do evento, disponíveis para todas as sub-páginas. Ordem de aninhamento:
// 1. EditEventSocketProvider — sincroniza o cache pela room event:{id}
// 2. EditEventSettingsProvider — form de EventSettings
// 3. EditEventInfoProvider — form + estado do EventInfoEditFloatingPanel
// 3.1 InfoEditingPresenceProvider — presença do domínio "info"
// 3.2 ResourcesCollaborationProvider — presença do domínio "resources" (Projetos/Disciplinas/Forms)
//     Os dois ficam aqui, e não na página, porque os painéis laterais (CurrentEventEditPanelsGroup) são
//     irmãos da página roteada, não descendentes, e ambos consomem o mesmo contexto.
// 4. EditEventPublicationProvider — publicar/despublicar (sempre com confirmação)
// 5. EditEventLifecycleProvider — duplicar/arquivar/desarquivar/excluir/congelar (idem)
// 6. EditEventAddMembersProvider — painel de Adicionar Membros
// 7. EditEventCreateDisciplineProvider — criação de disciplinas em lote
// 8. EditEventDisciplineDetailProvider — edição de uma disciplina
// 9. AddDisciplineTemplatesProvider — Adicionar Templates de Disciplina
// 10. EditEventCreateFormProvider — criação de form (em branco/template)
// 11. EditEventFormDetailProvider — edição de um form
// 12. AlterFormLinkedProjectsProvider — "Alterar Vinculações" (lado Form)
// 13. EditEventCreateProjectProvider — criação de projeto
// 14. EditEventProjectDetailProvider — edição de um projeto
// 15. LinkProjectDisciplinesProvider — "Anexar Disciplinas"
// 16. LinkProjectFormsProvider — "Vincular Formulário" (lado Projeto)
// 17. EditFormAssignmentProvider — "Editar Vinculação" de um FormAssignment
// 18. LinkDisciplineProjectsProvider — "Anexar a Projetos" (lado Disciplina)
// 19. EditEventSessionSettingsProvider — Configurações de Sessões (sessionMode)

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
