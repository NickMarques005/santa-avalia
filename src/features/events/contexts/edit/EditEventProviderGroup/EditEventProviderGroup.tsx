import React from "react";
import { EditEventSocketProvider } from "@/features/events/contexts/edit/EditEventSocketContext";
import { EditEventSettingsProvider } from "@/features/events/contexts/edit/EditEventSettingsContext";
import { EditEventInfoProvider } from "@/features/events/contexts/edit/EditEventInfoContext";
import { InfoEditingPresenceProvider } from "@/features/events/contexts/edit/InfoEditingPresenceContext";
import { ResourcesCollaborationProvider } from "@/features/events/contexts/edit/ResourcesCollaborationContext";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { EditEventPublicationProvider } from "@/features/events/contexts/edit/EditEventPublicationContext";
import { EditEventLifecycleProvider } from "@/features/events/contexts/edit/EditEventLifecycleContext";
import { EditEventAddMembersProvider } from "@/features/events/contexts/edit/EditEventAddMembersContext";
import { EditEventCreateDisciplineProvider } from "@/features/events/contexts/edit/EditEventCreateDisciplineContext";
import { EditEventDisciplineDetailProvider } from "@/features/events/contexts/edit/EditEventDisciplineDetailContext";
import { AddDisciplineTemplatesProvider } from "@/features/events/contexts/edit/AddDisciplineTemplatesContext";
import { EditEventCreateFormProvider } from "@/features/events/contexts/edit/EditEventCreateFormContext";
import { EditEventFormDetailProvider } from "@/features/events/contexts/edit/EditEventFormDetailContext";
import { AlterFormLinkedProjectsProvider } from "@/features/events/contexts/edit/AlterFormLinkedProjectsContext";
import { EditEventCreateProjectProvider } from "@/features/events/contexts/edit/EditEventCreateProjectContext";
import { EditEventProjectDetailProvider } from "@/features/events/contexts/edit/EditEventProjectDetailContext";
import { LinkProjectDisciplinesProvider } from "@/features/events/contexts/edit/LinkProjectDisciplinesContext";
import { LinkProjectFormsProvider } from "@/features/events/contexts/edit/LinkProjectFormsContext";
import { EditFormAssignmentProvider } from "@/features/events/contexts/edit/EditFormAssignmentContext";
import { LinkDisciplineProjectsProvider } from "@/features/events/contexts/edit/LinkDisciplineProjectsContext";
import { EditEventSessionSettingsProvider } from "@/features/events/contexts/edit/EditEventSessionSettingsContext";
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
// 12. AlterFormLinkedProjectsProvider — estado do painel "Alterar Vinculações" (lado Form, RDN Fase C)
// 13. EditEventCreateProjectProvider — estado do painel de criação de projeto (RDN Projetos, Fase C)
// 14. EditEventProjectDetailProvider — estado do painel de editar 1 projeto já existente
// 15. LinkProjectDisciplinesProvider — estado do painel "Anexar Disciplinas"
// 16. LinkProjectFormsProvider — estado do painel "Vincular Formulário" (lado Projeto)
// 17. EditFormAssignmentProvider — estado do painel "Editar Vinculação" de 1 FormAssignment
// 18. LinkDisciplineProjectsProvider — estado do painel "Anexar a Projetos" (lado Disciplina)
// 19. EditEventSessionSettingsProvider — estado do painel de Configurações de Sessões (sessionMode)
//
// IMPORTANTE — nenhum provider deste grupo deve renderizar <FormProvider> (react-hook-form)
// em volta de {children}: {children} aqui é a rota inteira de edição (header, todas as
// sub-páginas via <Outlet/>, painéis), então um <FormProvider> ambíguo nesse nível vaza pra
// TODO descendente. Como FormProvider é só um Context.Provider, o mais interno na árvore
// sempre vence pro useFormContext()/<Controller> — dois forms empilhados aqui (ex: Settings
// e Info) fazem o mais interno "sequestrar" silenciosamente os campos do outro, sem erro
// nenhum (foi exatamente o bug que corrigimos: EditEventInfoProvider envolvia {children} com
// o form de Info, escondendo o form de Settings de EditEventSettingsPage). Cada provider aqui
// deve só expor `methods` (o UseFormReturn) via seu próprio Context/hook (useEditEventSettings,
// useEditEventInfo, ...); quem monta o <FormProvider {...methods}> é o componente de
// página/painel que a feature realmente é dona e renderiza (ex: EditEventSettingsPage,
// EventInfoEditFloatingPanel) — nunca este grupo.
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
