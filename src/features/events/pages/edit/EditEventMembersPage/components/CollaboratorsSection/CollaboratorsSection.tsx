import React, { useMemo } from "react";
import styles from "./CollaboratorsSection.module.scss";
import { CollaboratorsSectionProps } from "./types";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import {
  FaUserGroup,
  FaClipboardCheck,
  FaStar,
  FaUserShield,
  FaUserTie,
} from "react-icons/fa6";
import { IconType } from "react-icons";

interface StatConfig {
  key: string;
  label: string;
  icon: IconType;
  filter?: (member: any) => boolean;
}
const STAT_CONFIGS: StatConfig[] = [
  {
    key: "organizers",
    label: "Organizador",
    icon: FaStar,
  },
  {
    key: "admins",
    label: "Admin",
    icon: FaUserShield,
    filter: (m) => m.role === "administrador",
  },
  {
    key: "managers",
    label: "Gerente",
    icon: FaUserTie,
    filter: (m) => m.role === "gerente",
  },
  {
    key: "evaluators",
    label: "Avaliador",
    icon: FaClipboardCheck,
    filter: (m) => m.role === "avaliador",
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


const CollaboratorsSection: React.FC<CollaboratorsSectionProps> = ({
  members = [],
  currentEvent,
}) => {
  const { isMobileDown, isMobileLargeDown, isTabletSmallDown } =
    useResponsive();

  const avatarMembers = members.map((member) => ({
    id: member.id,
    name: member.name,
    avatar: member.avatar,
    color: member.avatar ? undefined : generateColorFromName(member.name),
  }));

  const stats = useMemo(() => {
    let organizersCount = 0;
    if (currentEvent?.organizers && currentEvent.organizers.length > 0) {
      organizersCount = currentEvent.organizers.length;
    } else if (
      currentEvent?.organizerIds &&
      currentEvent.organizerIds.length > 0
    ) {
      organizersCount = currentEvent.organizerIds.length;
    }
    return STAT_CONFIGS.map((config) => {
      let count = 0;
      if (config.key === "organizers") count = organizersCount;
      else if (config.filter) count = members.filter(config.filter).length;
      const label =
        count === 1
          ? config.label
          : config.label === "Admin" || config.label === "Gerente"
            ? `${config.label}s`
            : `${config.label}es`;
      return {
        ...config,
        count,
        label,
      };
    });
  }, [members, currentEvent]);
  const statsModifiers = [
    isTabletSmallDown ? styles.tabletSmall : "",
    isMobileLargeDown ? styles.mobileLarge : "",
    isMobileDown ? styles.mobile : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={"dashboard-card"}>
      <div className={"dashboard-card-header"}>
        <h3 className={"dashboard-card-title"}>
          <div className={"dashboard-card-icon-wrapper"}>
            <FaUserGroup size={16} color="currentColor" />
          </div>
          Colaboradores participando
        </h3>
      </div>

      <div className={"dashboard-card-content"}>
        <div className={styles.collaboratorsContent}>
          <AvatarGroup
            members={avatarMembers}
            maxVisible={isMobileDown ? 5 : 8}
            size={isMobileDown ? 36 : 48}
            singleMemberLabel="colaborador"
            multipleMembersLabel="colaboradores"
            noMembersLabel="Nenhum colaborador"
          />

          <div className={`${styles.collaboratorsStats} ${statsModifiers}`}>
            {stats.map((stat) => (
              <div
                key={stat.key}
                className={styles.statPillCard}
                role="group"
                aria-label={`${stat.label} ${stat.count}`}
              >
                <div className={styles.iconContainer}>
                  {stat.icon && <stat.icon size={14} color="currentColor" />}
                </div>
                <div className={styles.statContent}>
                  <span className={styles.statValue}>{stat.count}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaboratorsSection;
