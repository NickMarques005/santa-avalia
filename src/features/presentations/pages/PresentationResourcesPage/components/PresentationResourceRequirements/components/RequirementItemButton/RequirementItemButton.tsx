import React from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import {
  LuChevronRight,
  LuCircle,
  LuCircleCheck,
  LuCircleDashed,
  LuLock,
} from "react-icons/lu";
import type { RequirementStatus } from "../../types";
import type { RequirementItemButtonProps } from "./types";
import styles from "./RequirementItemButton.module.scss";

const STATUS_ICON: Record<RequirementStatus, IconType> = {
  done: LuCircleCheck,
  pending: LuCircle,
  locked: LuLock,
  empty: LuCircleDashed,
};

const STATUS_LABEL: Record<RequirementStatus, string> = {
  done: "cumprido",
  pending: "pendente",
  locked: "bloqueado",
  empty: "nenhum ainda",
};

// Um requisito/recurso: ícone de estado (sem dot), nome e contagem. Leva até a seção correspondente.
const RequirementItemButton: React.FC<RequirementItemButtonProps> = ({
  item,
  onSelect,
}) => {
  const Icon = STATUS_ICON[item.status];

  return (
    <button
      type="button"
      className={clsx(styles.item, styles[item.status])}
      onClick={() => onSelect(item.targetId)}
      aria-label={`${item.label}: ${item.meta} (${STATUS_LABEL[item.status]}). Ir para a seção.`}
    >
      <Icon className={styles.icon} aria-hidden="true" />
      <span className={styles.text}>
        <span className={styles.label}>{item.label}</span>
        <span className={styles.meta}>{item.meta}</span>
      </span>
      <LuChevronRight className={styles.chevron} aria-hidden="true" />
    </button>
  );
};

export default RequirementItemButton;
