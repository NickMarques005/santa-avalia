import React, { useMemo } from "react";
import styles from "./CollaboratorsSection.module.scss";
import { CollaboratorsSectionProps } from "./types";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import {
  TbShieldCheck,
  TbUserStar,
  TbClipboardCheck,
  TbShieldLock,
  TbTrendingUp,
  TbTrendingDown,
} from "react-icons/tb";
import { TiHeartFullOutline } from "react-icons/ti";
import { LuMail, LuCircleDot, LuInfo } from "react-icons/lu";
import { EventMember } from "@/shared/types/event/event.types";
import MemberInlineStatCard from "../MemberInlineStatCard";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import { useEventPresence } from "@/features/events/subfeatures/edit/contexts/EditEventSocketContext";
import { useListEventInvitations } from "@/features/events/services/useListEventInvitations.api";
import { useGetEventMembersEngagement } from "@/features/events/services/useGetEventMembersEngagement.api";
import {
  resolveMemberEngagementMessage,
  type MemberEngagementTone,
} from "@/features/events/helpers/resolveMemberEngagementMessage.helper";

interface StatConfig {
  key: string;
  label: string;
  subLabel?: string;
  accentColor: string;
  icon: React.ComponentProps<typeof MemberInlineStatCard>["icon"];
  filter?: (member: EventMember) => boolean;
}

const STAT_CONFIGS: StatConfig[] = [
  {
    key: "admins",
    label: "Admins",
    icon: TbShieldCheck,
    accentColor: "#ef4444",
    filter: (m) => m.role === "administrador",
  },
  {
    key: "managers",
    label: "Gerentes",
    icon: TbUserStar,
    accentColor: "#3b82f6",
    filter: (m) => m.role === "gerente",
  },
  {
    key: "evaluators",
    label: "Avaliadores",
    icon: TbClipboardCheck,
    accentColor: "#8b5cf6",
    filter: (m) => m.role === "avaliador",
  },
  {
    key: "invites",
    label: "Convites",
    subLabel: "pendentes",
    icon: LuMail,
    accentColor: "#f97316",
  },
  {
    key: "online",
    label: "Online",
    subLabel: "agora",
    icon: LuCircleDot,
    accentColor: "#10b981",
  },
  {
    key: "advanced",
    label: "Permissões",
    subLabel: "avançadas",
    icon: TbShieldLock,
    accentColor: "#6366f1",
    filter: (m) => m.role === "administrador" || m.role === "gerente",
  },
];

function generateColorFromName(name: string): string {
  const colors = [
    "#ef4444",
    "#f97316",
    "#f59e0b",
    "#84cc16",
    "#22c55e",
    "#14b8a6",
    "#06b6d4",
    "#3b82f6",
    "#6366f1",
    "#8b5cf6",
    "#a855f7",
    "#d946ef",
    "#ec4899",
    "#f43f5e",
  ];
  const hash = name
    .split("")
    .reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
  return colors[Math.abs(hash) % colors.length];
}

const ENGAGEMENT_ICON_MAP: Record<MemberEngagementTone, React.ComponentType<{ size?: number; color?: string }>> = {
  excellent: TiHeartFullOutline,
  good: TbTrendingUp,
  moderate: TbTrendingUp,
  low: TbTrendingDown,
  none: LuInfo,
  "personal-active": TiHeartFullOutline,
  "personal-idle": LuInfo,
};

const ENGAGEMENT_COLOR_MAP: Record<MemberEngagementTone, string> = {
  excellent: "#e11d48",
  good: "#16a34a",
  moderate: "#d97706",
  low: "#ea580c",
  none: "#6b7280",
  "personal-active": "#e11d48",
  "personal-idle": "#6b7280",
};

const CollaboratorsSection: React.FC<CollaboratorsSectionProps> = ({
  members = [],
  currentEvent,
}) => {
  const { isMobileDown, isTabletLargeDown, isMobileLargeDown } =
    useResponsive();

  const avatarMembers = members.map((member) => ({
    id: member.id,
    name: member.name,
    avatar: member.avatar ?? undefined,
    color: member.avatar ? undefined : generateColorFromName(member.name),
  }));

  const { onlineCount, isEnabled: isPresenceOn } = useEventPresence();

  // limit:1 — só precisamos do `total` da paginação, sem type filter (soma
  // entry_request + entry_invite), mesma contagem exibida no header da
  // EditEventInvitationsPage.
  const pendingInvitesQuery = useListEventInvitations({
    eventId: currentEvent?.id ?? null,
    limit: 1,
  });
  const pendingInvitesCount = pendingInvitesQuery.data?.total ?? 0;

  const statCounts = useMemo(
    () => ({
      admins: members.filter((m) => m.role === "administrador").length,
      managers: members.filter((m) => m.role === "gerente").length,
      evaluators: members.filter((m) => m.role === "avaliador").length,
      invites: pendingInvitesCount,
      online: onlineCount,
      advanced: members.filter(
        (m) => m.role === "administrador" || m.role === "gerente",
      ).length,
    }),
    [members, onlineCount, pendingInvitesCount],
  );

  const engagementQuery = useGetEventMembersEngagement({
    eventId: currentEvent?.id ?? null,
  });
  const engagement = engagementQuery.data?.data;
  const engagementInfo = engagement
    ? resolveMemberEngagementMessage(engagement)
    : null;
  const EngagementIcon = engagementInfo
    ? ENGAGEMENT_ICON_MAP[engagementInfo.tone]
    : null;

  const totalActive = members.length;

  const avatarMaxVisible = isMobileDown
    ? 8
    : isMobileLargeDown
      ? 9
      : isTabletLargeDown
        ? 10
        : 7;
  const avatarSize = isMobileDown
    ? 38
    : isTabletLargeDown
      ? 48
      : isMobileLargeDown
        ? 56
        : 64;

  return (
    <PageSectionCard
      title="Colaboradores participando"
    >
      <div className={styles.collaboratorsLayout}>
        <div className={styles.avatarBlock}>
          <AvatarGroup
            members={avatarMembers}
            maxVisible={avatarMaxVisible}
            size={avatarSize}
            hasLabel={false}
          />
          <div className={styles.activeInfo}>
            <span className={styles.activeCount}>
              <strong>{totalActive}</strong> colaboradores ativos
              <span className={styles.activeDot} />
            </span>
            {engagement && (
              <span className={styles.activeSub}>
                {engagement.activeMembers} ativos nos últimos{" "}
                {engagement.periodDays} dias
              </span>
            )}
          </div>
        </div>

        <div className={styles.inlineStats}>
          {STAT_CONFIGS.filter((config) => config.key !== "online" || isPresenceOn).map((config) => (
            <MemberInlineStatCard
              key={config.key}
              icon={config.icon}
              count={statCounts[config.key as keyof typeof statCounts] ?? 0}
              label={config.label}
              subLabel={config.subLabel}
              accentColor={config.accentColor}
              compact={isMobileDown}
            />
          ))}
        </div>
      </div>

      {engagementInfo && EngagementIcon && (
        <div className={styles.engagementBadge}>
          <EngagementIcon
            size={18}
            color={ENGAGEMENT_COLOR_MAP[engagementInfo.tone]}
          />
          <span>{engagementInfo.message}</span>
        </div>
      )}
    </PageSectionCard>
  );
};

export default CollaboratorsSection;
