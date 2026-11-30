import React from "react";
import styles from "./EditEventInvitationsPage.module.scss";
import pageStyles from "../EditEventPages.module.scss";
import clsx from "clsx";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventAddMembers } from "@/features/events/subfeatures/edit/contexts/EditEventAddMembersContext";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import {
  MembersCollaborationProvider,
  useMembersCollaboration,
} from "@/features/events/subfeatures/edit/contexts/MembersCollaborationContext";
import { useCollaborationPageView } from "@/shared/hooks/collaboration/useCollaborationPageView";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuArrowLeft, LuUserPlus } from "react-icons/lu";
import { TbMailOpened } from "react-icons/tb";
import EditEventInvitationsControls from "./components/EditEventInvitationsControls";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import { getEditEventInvitationsTableColumns } from "./components/EditEventInvitationsTableColumns/EditEventInvitationsTableColumns";
import { useEditEventInvitationsListBehavior } from "./hooks/useEditEventInvitationsListBehavior";
import { useEventInvitationActions } from "./hooks/useEventInvitationActions";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import type { EventInvitation } from "@/features/events/types/eventInvitation.types";

// Conteúdo real da página — vive dentro de MembersCollaborationProvider (ver
// wrapper abaixo) porque consome useMembersCollaboration para o indicador
// opcional de "alguém com o menu de ações desta linha aberto".
const EditEventInvitationsPageContent: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event ?? null;
  const eventId = event?.id ?? null;
  const { open: openAddMembers } = useEditEventAddMembers();
  const { isClosed, endedLabel } = useCurrentEventPhase();

  // Presença de página (nível 1) — "Você e mais N estão nesta página".
  const { otherActiveActors: pageOtherActors, isSelfActive: isPageSelfActive } =
    useCollaborationPageView(eventId, "members");

  // Presença de objeto (nível 2, opcional) — quem está com o menu de ações
  // de um convite/solicitação aberto agora, ver EditEventInvitationsTableColumns.
  const { entriesByTarget, announceStart, announceStop } = useMembersCollaboration();

  const membersPath = eventId
    ? CompleteCurrentEventEditPaths.MEMBERS.replace(":id", encodeURIComponent(eventId))
    : "#";

  const {
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    sort,
    setSort,
    page,
    setPage,
    limit,
    items,
    total,
    isLoading,
  } = useEditEventInvitationsListBehavior(eventId);

  const { handleAccept, handleReject, handleCancel, handleResend, confirmationProps } =
    useEventInvitationActions({ eventId });

  const columns = React.useMemo(
    () =>
      getEditEventInvitationsTableColumns({
        onAccept: handleAccept,
        onReject: handleReject,
        onCancel: handleCancel,
        onResend: handleResend,
        locked: isClosed,
        entriesByTarget,
        onActionsOpenChange: (invitationId, open) => {
          if (open) announceStart("invitation-action", invitationId);
          else announceStop(invitationId);
        },
      }),
    [handleAccept, handleReject, handleCancel, handleResend, isClosed, entriesByTarget, announceStart, announceStop],
  );

  const isFilterActive = !!(search || typeFilter !== "all");

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <div className={styles.backRow}>
        <ButtonLink to={membersPath} variant="ghost" scheme="neutral" size="sm" leftIcon={LuArrowLeft}>
          Voltar para Membros
        </ButtonLink>
      </div>

      <PageSectionHeader
        title="Convites Pendentes"
        description="Solicitações de entrada e convites enviados que ainda não foram respondidos."
        presence={
          <CollaboratorStack
            otherActors={pageOtherActors}
            isSelfActive={isPageSelfActive}
            verb="nesta página"
          />
        }
        rightContent={
          isClosed ? undefined : (
            <EventPermissionGate anyOf={["canManageMembers", "canInviteGuests"]}>
              <Button variant="filled" scheme="primary" leftIcon={LuUserPlus} onClick={openAddMembers}>
                Convidar membro
              </Button>
            </EventPermissionGate>
          )
        }
      />

      {isClosed && (
        <InfoMessage dismissible={false}
          title={`Evento ${endedLabel}`}
          description="Convites e solicitações pendentes não podem mais ser aceitos nem reenviados. Ainda é possível recusar solicitações e cancelar convites."
        />
      )}

      <div className={styles.section}>
        <EditEventInvitationsControls
          search={search}
          onSearchChange={setSearch}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          sort={sort}
          onSortChange={setSort}
        />

        <MuiBaseTable<EventInvitation>
          columns={columns}
          rows={items}
          total={total}
          loading={isLoading}
          paginationMode="server"
          paginationModel={{ page: page - 1, pageSize: limit }}
          onPaginationModelChange={(model) => setPage(model.page + 1)}
          pageSizeOptions={[limit]}
          className={styles.tableWrap}
          height={520}
          loadingScheme="primary"
          emptyFallback={
            <EmptyStateFallback
              title="Nenhum convite encontrado"
              description={
                isFilterActive
                  ? "Tente ajustar os filtros de busca."
                  : "Não há solicitações ou convites pendentes neste evento."
              }
              icon={<TbMailOpened size={36} color="#cbd5e1" />}
              size="small"
              showCircularBackground
              centered
            />
          }
        />
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

const EditEventInvitationsPage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  return (
    <MembersCollaborationProvider eventId={eventId}>
      <EditEventInvitationsPageContent />
    </MembersCollaborationProvider>
  );
};

export default EditEventInvitationsPage;
