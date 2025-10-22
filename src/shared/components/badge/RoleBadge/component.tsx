import React from "react";
import clsx from "clsx";
import styles from "./RoleBadge.module.scss";
import { RoleBadgeProps } from "./types";

const roleMap: Record<string, { label: string; key: string }> = {
  administrador: { label: "Administrador", key: "roleAdmin" },
  gerente: { label: "Gerente", key: "roleGerente" },
  avaliador: { label: "Avaliador", key: "roleAvaliador" },
};

const RoleBadge: React.FC<RoleBadgeProps> = ({
  role,
  variant = "list",
  appearance = "filled",
  className,
  title,
  forceRole,
  isOrganizer,
}) => {
  const forced = forceRole ?? (isOrganizer ? "Organizador" : undefined);

  if (forced) {
    const roleClassKey = appearance === "outlined" ? "roleOrganizerOutlined" : "roleOrganizer";
    return (
      <span
        className={clsx(styles.roleBadge, styles[roleClassKey], styles[variant], className)}
        title={title ?? forced}
        aria-label={forced}
      >
        {forced}
      </span>
    );
  }

  const key = (role || "").toString().toLowerCase();
  const map = roleMap[key] ?? { label: role ?? "Membro", key: "roleDefault" };
  const roleClassKey = appearance === "outlined" ? `${map.key}Outlined` : map.key;

  return (
    <span
      className={clsx(styles.roleBadge, styles[roleClassKey], styles[variant], className)}
      title={title ?? map.label}
      aria-label={`Cargo: ${map.label}`}
    >
      {map.label}
    </span>
  );
};

export default RoleBadge;