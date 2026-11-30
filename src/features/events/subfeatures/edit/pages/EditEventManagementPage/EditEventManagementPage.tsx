import React from "react";
import HelpButton from "@/features/documentation/components/HelpButton";
import clsx from "clsx";
import pageStyles from "../EditEventPages.module.scss";
import styles from "./EditEventManagementPage.module.scss";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventPublication } from "@/features/events/subfeatures/edit/contexts/EditEventPublicationContext";
import { useEditEventLifecycle } from "@/features/events/subfeatures/edit/contexts/EditEventLifecycleContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";
import { getUnpublishLockReason } from "@/features/events/helpers/eventStatusHandler";
import { useCollaborationPageView } from "@/shared/hooks/collaboration/useCollaborationPageView";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import EventManagementActionCard from "./components/EventManagementActionCard";
import HoverManyInfoIconWrap from "@/shared/components/primitives/icon/HoverManyInfoIconWrap";
import {
  LuArchive,
  LuArchiveRestore,
  LuCopy,
  LuTrash2,
  LuGlobe,
  LuGlobeLock,
  LuSettings2,
  LuTriangleAlert,
} from "react-icons/lu";
import { BsShieldFillExclamation } from "react-icons/bs";

// Todas as ações desta página (publicar/despublicar/duplicar/
// arquivar/excluir) vêm de EditEventPublicationContext + EditEventLifecycleContext
// já com confirmação e toasts embutidos — esta página só monta a UI, sem
// lógica própria de fluxo.
const EditEventManagementPage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const permissions = useEventManagementPermissions(currentEvent?.event);
  const event = currentEvent?.event;
  const { isClosed } = useCurrentEventPhase();

  const {
    requestArchive,
    unarchiveEvent,
    requestDelete,
    requestDuplicate,
    isArchiving,
    isUnarchiving,
    isDeleting,
    isDuplicating,
  } = useEditEventLifecycle();

  const {
    requestPublish,
    requestUnpublish,
    isPublishing,
    isUnpublishing,
    publishReadiness,
  } = useEditEventPublication();

  // Mesmo critério do botão de publicar no header (canPublish = permissão de
  // papel, não "está pronto") — aqui só usamos a readiness pra explicar
  // pendências, sem duplicar o fetch (publishReadiness já vem do contexto).
  const publishPendingReasons =
    !event?.isPublished && !publishReadiness.isLoading
      ? publishReadiness.reasons
      : [];

  // Presença de página (nível 1, sem entidade/campo — esta tela é só ações,
  // ver progress/TODO-colaboracao-tempo-real-pendencias.md "Observação sobre
  // Gestão"). verb="nesta página" porque ninguém "edita" nada aqui.
  const { otherActiveActors, isSelfActive } = useCollaborationPageView(
    currentEvent?.event.id ?? null,
    "management",
  );

  if (!currentEvent || !event) return null;

  // Travas por fase (o backend recusa as mesmas ações): despublicar só antes de começar; excluir não com o evento
  // em andamento nem com resultados publicados. Arquivar segue livre — é reversível e preserva tudo.
  const unpublishLockedReason = event.isPublished ? getUnpublishLockReason(event.status) : undefined;
  const deleteLockedReason =
    event.status === "in_progress"
      ? "O evento está em andamento — encerre ou cancele o evento antes de excluí-lo."
      : isClosed && event.lifecycle?.resultsPublishedAt
        ? "Os resultados deste evento estão publicados — despublique os resultados antes de excluir o evento."
        : undefined;

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer, styles.pageWrap)}>
      {/* Fora do fluxo de propósito — ver .presenceFloating. */}
      <CollaboratorStack
        otherActors={otherActiveActors}
        isSelfActive={isSelfActive}
        verb="nesta página"
        className={styles.presenceFloating}
      />

      <EventPermissionGate
        require="hasAnyManagementAccess"
        fallback={
          <InfoMessage dismissible={false}
            variant="warning"
            title="Sem permissão"
            description="Você não tem permissão para executar ações de gestão neste evento."
          />
        }
      >
        <div className={styles.sectionsColumn}>
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionIcon} aria-hidden>
                <LuSettings2 size={18} />
              </span>
              <h2 className={styles.sectionTitle}>Ações Gerais</h2>
              <HelpButton
                slug="eventos/gestao"
                size="sm"
                className={styles.sectionHelp}
                ariaLabel="Ajuda sobre a gestão do evento"
              />
            </div>

            <div className={styles.cardsColumn}>
              <EventPermissionGate require="canDuplicate">
                <EventManagementActionCard
                  variant="neutral"
                  icon={LuCopy}
                  title="Duplicar evento"
                  description="Gera uma nova cópia com as mesmas configurações, disciplinas e estrutura — pronta para um novo ciclo, sem herdar período, membros, projetos ou dados já preenchidos."
                  actionLabel="Duplicar"
                  onAction={requestDuplicate}
                  loading={isDuplicating}
                  disabled={isDuplicating}
                />
              </EventPermissionGate>

              <EventManagementActionCard
                variant="action"
                icon={event.isPublished ? LuGlobeLock : LuGlobe}
                title={event.isPublished ? "Despublicar evento" : "Publicar evento"}
                titleAdornment={
                  publishPendingReasons.length > 0 && (
                    <HoverManyInfoIconWrap
                      icon={LuTriangleAlert}
                      scheme="warning"
                      size="sm"
                      title="Pendências para publicar"
                      messages={publishPendingReasons}
                      ariaLabel="Ver pendências que impedem a publicação do evento"
                    />
                  )
                }
                description={
                  event.isPublished
                    ? "Volta o evento para rascunho e cancela o início e o encerramento automáticos até que ele seja publicado novamente. Dados preenchidos e acessos de membros não são afetados. Só é possível antes de o evento começar."
                    : "Verifica se o evento está pronto e o publica: o início e o encerramento passam a ser automáticos no período configurado (horário de Brasília), e os membros são notificados."
                }
                lockedReason={unpublishLockedReason}
                actionLabel={event.isPublished ? "Despublicar" : "Publicar"}
                onAction={event.isPublished ? requestUnpublish : requestPublish}
                loading={event.isPublished ? isUnpublishing : isPublishing}
                disabled={!permissions.canPublish || isPublishing || isUnpublishing}
              />
            </div>
          </div>

          <EventPermissionGate anyOf={["canArchive", "canDelete"]}>
            <div className={styles.section}>
              <div className={clsx(styles.sectionHeader, styles.dangerHeader)}>
                <span className={styles.sectionIcon} aria-hidden>
                  <BsShieldFillExclamation size={16} />
                </span>
                <h2 className={clsx(styles.sectionTitle, styles.dangerTitle)}>
                  Zona de Perigo
                </h2>
              </div>

              <div className={styles.cardsColumn}>
                <EventPermissionGate require="canArchive">
                  <EventManagementActionCard
                    variant="warning"
                    icon={event.isArchived ? LuArchiveRestore : LuArchive}
                    title={
                      event.isArchived ? "Desarquivar evento" : "Arquivar evento"
                    }
                    description={
                      event.isArchived
                        ? "Reativa o evento nas listagens principais e libera a edição normal para todos os membros com acesso."
                        : "Torna o evento somente leitura e o remove das listagens ativas, preservando todo o histórico. Você pode desarquivar quando quiser."
                    }
                    actionLabel={event.isArchived ? "Desarquivar" : "Arquivar"}
                    onAction={event.isArchived ? unarchiveEvent : requestArchive}
                    loading={event.isArchived ? isUnarchiving : isArchiving}
                    disabled={isArchiving || isUnarchiving}
                  />
                </EventPermissionGate>

                <EventPermissionGate require="canDelete">
                  <EventManagementActionCard
                    variant="danger"
                    icon={LuTrash2}
                    title="Excluir evento"
                    description="Remove o evento da visão de todos os membros imediatamente. A exclusão é reversível por 30 dias — depois disso, apenas um admin da plataforma pode restaurar ou apagar em definitivo."
                    lockedReason={deleteLockedReason}
                    actionLabel="Excluir"
                    onAction={requestDelete}
                    loading={isDeleting}
                    disabled={isDeleting}
                  />
                </EventPermissionGate>
              </div>
            </div>
          </EventPermissionGate>
        </div>
      </EventPermissionGate>
    </div>
  );
};

export default EditEventManagementPage;
