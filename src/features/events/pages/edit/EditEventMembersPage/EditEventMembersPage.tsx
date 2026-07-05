import React, { useMemo, useState } from "react";
import styles from "./EditEventMembersPage.module.scss";
import pageStyles from "../EditEventPages.module.scss";
import { useCurrentEvent } from "@/features/events/contexts/CurrentEventContext";
import { mockEventMembers } from "@/shared/mocks/eventMembersMockData";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/userProfileNavigation";
import { useEventMemberActions } from "./hooks/useEventMemberActions";
import CollaboratorsSection from "./components/CollaboratorsSection";
import MembersTableSection from "./components/MembersTableSection";
import PendingInvitesCard from "./components/PendingInvitesCard";
import RolePermissionsCard from "./components/RolePermissionsCard";
import RecentActivityCard from "./components/RecentActivityCard";
import EventMembersPageHeader from "./components/EventMembersPageHeader";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import RoleDistributionCard from "./components/RoleDistributionCard";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import clsx from "clsx";

const EditEventMembersPage: React.FC = () => {
  const { currentEvent } = useCurrentEvent();
  const { hardNavigateToViewProfile } = useProfileNavigation();
  const { handleAddMember } = useEventMemberActions();
  const { isLaptopDown, isTabletLargeDown } = useResponsive();

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState<string | undefined>(
    undefined,
  );
  const [permissionFilter, setPermissionFilter] = useState<string | undefined>(
    undefined,
  );
  const [orderFilter, setOrderFilter] = useState<string>("most_active");

  const allMembers = useMemo(() => mockEventMembers || [], []);

  // Grid externo: lado a lado em laptop+, coluna única abaixo
  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const sidebarColumns = isTabletLargeDown
    ? "1fr"
    : isLaptopDown
      ? "1fr 1fr"
      : "1fr";

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <SectionGrid columns={outerColumns} gap="md">
        {/* Coluna principal */}
        <SectionGridItem>
          <div className={styles.mainColumn}>
            <EventMembersPageHeader
              onImport={() => console.log("importar membros")}
              onInviteByLink={() => console.log("convidar por link")}
              onAddMember={() => handleAddMember()}
            />

            <CollaboratorsSection
              members={mockEventMembers}
              currentEvent={currentEvent}
            />

            <MembersTableSection
              members={allMembers}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              roleFilter={roleFilter}
              onRoleFilterChange={setRoleFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              permissionFilter={permissionFilter}
              onPermissionFilterChange={setPermissionFilter}
              orderFilter={orderFilter}
              onOrderFilterChange={setOrderFilter}
              onViewProfile={(username) => hardNavigateToViewProfile(username)}
            />
          </div>
        </SectionGridItem>

        <SectionGridItem>
          <SectionSidebar gap="md" stickyTop="1rem">
            <SectionGrid columns={sidebarColumns} gap="md">
              <SectionGridItem>
                <RoleDistributionCard
                  members={allMembers}
                  currentEvent={currentEvent}
                />
              </SectionGridItem>

              <SectionGridItem>
                <PendingInvitesCard />
              </SectionGridItem>

              <SectionGridItem>
                <RolePermissionsCard />
              </SectionGridItem>

              <SectionGridItem>
                <RecentActivityCard />
              </SectionGridItem>
            </SectionGrid>
          </SectionSidebar>
        </SectionGridItem>
      </SectionGrid>
    </div>
  );
};

export default EditEventMembersPage;
