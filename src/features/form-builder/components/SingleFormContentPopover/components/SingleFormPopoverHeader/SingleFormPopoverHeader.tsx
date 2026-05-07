import React from "react";
import styles from "./SingleFormPopoverHeader.module.scss";
import clsx from "clsx";
import { SingleFormPopoverHeaderProps } from "./types";
import { FaFileLines } from "react-icons/fa6";
import { IconType } from "react-icons";
import { LuCircle, LuCircleCheck, LuClock } from "react-icons/lu";

const SingleFormPopoverHeader: React.FC<SingleFormPopoverHeaderProps> = ({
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

  const StatusIcon: IconType =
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
            {StatusIcon && <StatusIcon size={13} color="#fff" />}
            <span className={styles.statusText}>{statusLabel}</span>
          </span>
        </div>
      </div>
    </header>
  );
};

export default SingleFormPopoverHeader;
