import React from "react";
import clsx from "clsx";
import { LuCheck, LuLock } from "react-icons/lu";
import type { RequirementsProgressRingProps } from "./types";
import styles from "./RequirementsProgressRing.module.scss";

// Anel de progresso dos obrigatórios. Pronta: check; iniciada/encerrada: cadeado (não há mais o que cumprir).
const RequirementsProgressRing: React.FC<RequirementsProgressRingProps> = ({ done, total, tone }) => {
  const percent = total > 0 ? (done / total) * 100 : 0;

  return (
    <div className={clsx(styles.ring, styles[tone])} role="img" aria-label={`${done} de ${total} requisitos obrigatórios cumpridos`}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle className={styles.track} cx="18" cy="18" r="15.9155" />
        <circle className={styles.fill} cx="18" cy="18" r="15.9155" strokeDasharray={`${percent} 100`} />
      </svg>
      <span className={styles.center} aria-hidden="true">
        {tone === "pending" ? (
          <>
            {done}
            <span className={styles.total}>/{total}</span>
          </>
        ) : tone === "ready" ? (
          <LuCheck />
        ) : (
          <LuLock />
        )}
      </span>
    </div>
  );
};

export default RequirementsProgressRing;
