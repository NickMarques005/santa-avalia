import React from "react";
import clsx from "clsx";
import { TbClock } from "react-icons/tb";
import type { SessionCalendarStatus } from "../../types";
import styles from "./SessionStatusIcon.module.scss";
import { FiCheckCircle } from "react-icons/fi";

interface SessionStatusIconProps {
  status: SessionCalendarStatus;
  size?: number;
  className?: string;
}

const SessionStatusIcon: React.FC<SessionStatusIconProps> = ({ status, size = 18, className }) => (
  <span
    className={clsx(styles.wrap, styles[status], className)}
    style={{ width: size, height: size }}
    aria-hidden="true"
  >
    {status === "finished" && <FiCheckCircle size={size - 2} />}
    {status === "live" && <span className={styles.dot} />}
    {status === "scheduled" && <TbClock size={size - 2} strokeWidth={2.2} />}
  </span>
);

export default SessionStatusIcon;
