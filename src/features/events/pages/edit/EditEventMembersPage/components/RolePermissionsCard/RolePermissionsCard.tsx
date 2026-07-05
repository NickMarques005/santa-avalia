import React from "react";
import styles from "./RolePermissionsCard.module.scss";
import {
  TbShieldCheck,
  TbUserStar,
  TbClipboardCheck,
  TbUsersGroup,
} from "react-icons/tb";
import { IconType } from "react-icons";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";

interface RolePermission {
  role: string;
  icon: IconType;
  color: string;
  bg: string;
  borderColor: string;
  permission: string;
  description: string;
  // Badge de nível: 1 = básico, 2 = médio, 3 = avançado, 4 = total
  level: 1 | 2 | 3 | 4;
  levelLabel: string;
}

const ROLE_PERMISSIONS: RolePermission[] = [
  {
    role: "Admin",
    icon: TbShieldCheck,
    color: "#b91c1c",
    bg: "#fef2f2",
    borderColor: "#fca5a5",
    permission: "Acesso total",
    description: "Gerencia evento, membros, formulários e configurações",
    level: 4,
    levelLabel: "Total",
  },
  {
    role: "Organizador",
    icon: TbUsersGroup,
    color: "#c2410c",
    bg: "#fff7ed",
    borderColor: "#fdba74",
    permission: "Organização",
    description: "Coordena atividades, projetos e cronograma do evento",
    level: 3,
    levelLabel: "Alto",
  },
  {
    role: "Gerente",
    icon: TbUserStar,
    color: "#1d4ed8",
    bg: "#eff6ff",
    borderColor: "#93c5fd",
    permission: "Projetos e recursos",
    description: "Gerencia projetos, recursos e membros da equipe",
    level: 3,
    levelLabel: "Alto",
  },
  {
    role: "Avaliador",
    icon: TbClipboardCheck,
    color: "#7c3aed",
    bg: "#f5f3ff",
    borderColor: "#c4b5fd",
    permission: "Avaliações",
    description: "Preenche formulários e acessa relatórios de avaliação",
    level: 2,
    levelLabel: "Médio",
  },
];

const LEVEL_DOTS = 4;

const RolePermissionsCard: React.FC = () => {
  return (
    <PageSectionCard title="Permissões por cargo">
      <div className={styles.list}>
        {ROLE_PERMISSIONS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.role}
              className={styles.item}
              style={
                {
                  "--role-color": item.color,
                  "--role-bg": item.bg,
                  "--role-border": item.borderColor,
                } as React.CSSProperties
              }
            >
              <div className={styles.iconWrap}>
                <Icon size={16} color="currentColor" />
              </div>

              <div className={styles.content}>
                <div className={styles.topRow}>
                  <span className={styles.roleName}>{item.role}</span>
                  <span className={styles.permissionBadge}>
                    {item.permission}
                  </span>
                </div>
                <span className={styles.description}>{item.description}</span>
              </div>

              <div
                className={styles.levelMeter}
                aria-label={`Nível ${item.levelLabel}`}
              >
                {Array.from({ length: LEVEL_DOTS }).map((_, i) => (
                  <span
                    key={i}
                    className={styles.levelDot}
                    data-active={i < item.level}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </PageSectionCard>
  );
};

export default RolePermissionsCard;
