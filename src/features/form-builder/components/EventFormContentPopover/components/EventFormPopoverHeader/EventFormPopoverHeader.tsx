import React from "react";
import styles from "./EventFormPopoverHeader.module.scss";
import clsx from "clsx";
import { EventFormPopoverHeaderProps } from "./types";
import { FaFileLines } from "react-icons/fa6";
import { LuCircle, LuCircleCheck, LuClock } from "react-icons/lu";
const EventFormPopoverHeader: React.FC<EventFormPopoverHeaderProps> = ({
  logoSrc,
  title,
  status,
}) => {
  const statusLabel =
    status === "published"
      ? "Publicado"
      : status === "draft"
        ? "Rascunho"
        : "Arquivado";

  const StatusIcon =
    status === "published"
      ? LuCircleCheck
      : status === "draft"
        ? LuCircle
        : LuClock;

  return (
    <header className={clsx(styles.header)}>
      <div className={styles.logoWrap}>
        {logoSrc ? (
          <img src={logoSrc} alt="logo do formulário" className={styles.logo} />
        ) : (
          <div className={styles.logoFallback}>
            <FaFileLines size={28} color={"#dc2626"} />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{title || "Formulário sem título"}</h3>
        <div className={styles.meta}>
          <span className={styles.statusBadge} data-status={status}>
            {StatusIcon && <StatusIcon size={12} color="#fff" />}
            <span className={styles.statusText}>{statusLabel}</span>
          </span>
        </div>
      </div>
    </header>
  );
};

export default EventFormPopoverHeader;
