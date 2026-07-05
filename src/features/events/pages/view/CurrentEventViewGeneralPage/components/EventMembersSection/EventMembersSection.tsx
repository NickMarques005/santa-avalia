import React, { useMemo } from "react";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import UserProfileCard from "@/shared/components/display/card/user/UserProfileCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuUsers } from "react-icons/lu";
import type { EventMember } from "@/shared/types/features/event/event.types";
import type { AppUser } from "@/shared/types/user/user.types";
import type { EventRole } from "@/shared/types/features/event/event.structure.types";
import styles from "./EventMembersSection.module.scss";

const ROLE_LABELS: Partial<Record<EventRole, string>> = {
  avaliador: "Avaliadores",
  administrador: "Administradores",
  gerente: "Gerentes",
  organizador: "Organizadores",
};

// Ordem de exibição dos chips
const ROLE_ORDER: EventRole[] = ["organizador", "administrador", "gerente", "avaliador"];

interface EventMembersSectionProps {
  members: EventMember[];
  onView?: (id: string, username: string) => void;
  onAddToEvent?: (id: string) => void;
  isLoading?: boolean;
}

const toAppUser = (m: EventMember): AppUser => m as unknown as AppUser;

const EventMembersSection: React.FC<EventMembersSectionProps> = ({
  members,
  onView,
  onAddToEvent,
  isLoading
}) => {
  const roleBreakdown = useMemo(() => {
    return members.reduce<Partial<Record<EventRole, number>>>((acc, m) => {
      // Organizadores são identificados pela flag isOrganizer
      const role: EventRole = m.isOrganizer ? "organizador" : ((m.role ?? "avaliador") as EventRole);
      acc[role] = (acc[role] ?? 0) + 1;
      return acc;
    }, {});
  }, [members]);

  // Chips ordenados pela ordem definida acima
  const roleEntries = ROLE_ORDER
    .filter((role) => roleBreakdown[role] !== undefined)
    .map((role) => [role, roleBreakdown[role]!] as [EventRole, number]);

  return (
    <ContentGroup
      title="Membros do Evento"
      groupIcon={<LuUsers color="currentColor" />}
      groupIconSize={18}
      hasDivider
      className={styles.wrapper}
    >
      {members.length > 0 && (
        <div className={styles.summaryBar}>
          <div className={styles.totalPill}>
            <span className={styles.totalCount}>{members.length}</span>
            <span className={styles.totalLabel}>
              {members.length === 1 ? "membro" : "membros"}
            </span>
          </div>

          {roleEntries.length > 0 && <span className={styles.divider} />}

          <div className={styles.roleChips}>
            {roleEntries.map(([role, count]) => (
              <span
                key={role}
                className={styles.roleChip}
                data-role={role}
              >
                {ROLE_LABELS[role] ?? role} ({count})
              </span>
            ))}
          </div>
        </div>
      )}

      <BaseGrid<EventMember>
        items={members}
        renderCard={(member) => (
          <UserProfileCard
            user={toAppUser(member)}
            variant="grid"
            onView={onView}
            onAddToEvent={onAddToEvent}
            isEventOrganizer={!!member.isOrganizer}
          />
        )}
        minCardWidth={230}
        maxColumns={3}
        gap={10}
        initialLoading={isLoading}
        emptyComponent={
          <EmptyStateFallback
            icon={<LuUsers />}
            title="Nenhum membro"
            description="Este evento ainda não possui membros adicionados."
            size="medium"
          />
        }
      />
    </ContentGroup>
  );
};

export default EventMembersSection;