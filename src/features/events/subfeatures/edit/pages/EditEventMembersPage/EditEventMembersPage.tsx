import React, { useEffect, useState } from "react";
import styles from "./EditEventMembersPage.module.scss";
import pageStyles from "../EditEventPages.module.scss";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useEditEventAddMembers } from "@/features/events/subfeatures/edit/contexts/EditEventAddMembersContext";
import { MembersCollaborationProvider } from "@/features/events/subfeatures/edit/contexts/MembersCollaborationContext";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/useProfileNavigation";
import { useEventMemberActions } from "./hooks/useEventMemberActions";
import { useGetEventMembers } from "@/features/events/services/useGetEventMembers.api";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import CollaboratorsSection from "./components/CollaboratorsSection";
import MembersTableSection from "./components/MembersTableSection";
import PendingInvitesCard from "./components/PendingInvitesCard";
//import RolePermissionsCard from "./components/RolePermissionsCard";
import RecentActivityCard from "./components/RecentActivityCard";
import EventMembersPageHeader from "./components/EventMembersPageHeader";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import RoleDistributionCard from "./components/RoleDistributionCard";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import type { GridPaginationModel } from "@mui/x-data-grid";
import type { UserRole } from "@/shared/types/auth/userRole.types";
import clsx from "clsx";

const EditEventMembersPage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event ?? null;
  const eventId = event?.id ?? null;

  const { navigateToViewProfile } = useProfileNavigation();
  const { canManageMembers } = useEventManagementPermissions(event);
  const { isClosed, endedLabel } = useCurrentEventPhase();
  const { user } = useUser();
  const { isLaptopDown, isTabletLargeDown } = useResponsive();
  const { open: openAddMembers } = useEditEventAddMembers();
  const allowDirectAdd = !!event?.settings?.registration?.allowDirectAdd;

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | undefined>(undefined);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  // Volta pra primeira página sempre que busca/filtro mudam
  useEffect(() => {
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
  }, [searchQuery, roleFilter]);

  const membersQuery = useGetEventMembers({
    eventId,
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
    search: searchQuery || undefined,
    role: roleFilter,
  });
  const members = membersQuery.data?.data ?? [];
  const total = membersQuery.data?.total ?? 0;

  // Cards de resumo (distribuição por função, colaboradores) representam o
  // evento inteiro, não a página/filtro atual da tabela — busca separada,
  // sem search/role, limite alto (100, teto do backend).
  const statsQuery = useGetEventMembers({ eventId, page: 1, limit: 100 });
  const allMembers = statsQuery.data?.data ?? [];

  const organizerCount =
    event?.organizers?.length ?? event?.organizerIds?.length ?? 0;

  const {
    handleRemoveMember,
    handlePromoteToOrganizer,
    handleRemoveOrganizer,
    handleLeaveEvent,
    confirmationProps,
  } = useEventMemberActions({ eventId, organizerCount });

  // Cards de resumo dependem da lista completa: sem ela a página montaria vazia
  const isInitialLoading = useInitialLoading(statsQuery);

  // Grid externo: lado a lado em laptop+, coluna única abaixo
  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const sidebarColumns = isTabletLargeDown
    ? "1fr"
    : isLaptopDown
      ? "1fr 1fr"
      : "1fr";

  if (isInitialLoading) return <EditEventPageSkeleton />;

  return (
    <MembersCollaborationProvider eventId={eventId}>
      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        <SectionGrid columns={outerColumns} gap="md">
          {/* Coluna principal */}
          <SectionGridItem>
            <div className={styles.mainColumn}>
              {isClosed && (
                <InfoMessage dismissible={false}
                  title={`Evento ${endedLabel}`}
                  description="Depois do fim do evento não é possível convidar, adicionar nem remover membros — a equipe e os avaliadores ficam como estavam, para preservar as avaliações. Papéis de organização e sair do evento continuam disponíveis."
                />
              )}

              <EventMembersPageHeader
                locked={isClosed}
                onAddMember={openAddMembers}
                addMemberLabel={
                  allowDirectAdd ? "Adicionar membro" : "Convidar membro"
                }
              />

              <CollaboratorsSection members={allMembers} currentEvent={event} />

              <MembersTableSection
                members={members}
                total={total}
                isLoading={membersQuery.isLoading || membersQuery.isFetching}
                paginationModel={paginationModel}
                onPaginationModelChange={setPaginationModel}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                roleFilter={roleFilter}
                onRoleFilterChange={setRoleFilter}
                onViewProfile={(username) => navigateToViewProfile(username)}
                onRemoveMember={handleRemoveMember}
                onPromoteToOrganizer={handlePromoteToOrganizer}
                onRemoveOrganizer={handleRemoveOrganizer}
                onLeaveEvent={handleLeaveEvent}
                canManageMembers={canManageMembers}
                membersLocked={isClosed}
                eventRoleOverrides={event?.settings?.roles}
                currentUserId={user?.id ?? null}
                organizerCount={organizerCount}
              />
            </div>
          </SectionGridItem>

          <SectionGridItem>
            <SectionSidebar gap="md" stickyTop="1rem">
              <SectionGrid columns={sidebarColumns} gap="md">
                <SectionGridItem>
                  <RoleDistributionCard members={allMembers} />
                </SectionGridItem>

                <SectionGridItem>
                  <PendingInvitesCard />
                </SectionGridItem>

                {/*
                <SectionGridItem>
                <RolePermissionsCard />
              </SectionGridItem>
              */}

                <SectionGridItem>
                  <RecentActivityCard eventId={eventId ?? ""} />
                </SectionGridItem>
              </SectionGrid>
            </SectionSidebar>
          </SectionGridItem>
        </SectionGrid>

        <ConfirmationFloatingPanel {...confirmationProps} />
      </div>
    </MembersCollaborationProvider>
  );
};

export default EditEventMembersPage;
