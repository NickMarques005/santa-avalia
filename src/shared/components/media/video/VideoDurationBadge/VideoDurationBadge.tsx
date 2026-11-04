import React from "react";
import clsx from "clsx";
import styles from "./VideoDurationBadge.module.scss";
import { formatDuration } from "@/shared/utils/media/formatDuration";

interface VideoDurationBadgeProps {
  durationSec: number;
  className?: string;
}

const VideoDurationBadge: React.FC<VideoDurationBadgeProps> = ({ durationSec, className }) => (
  <span className={clsx(styles.badge, className)}>{formatDuration(durationSec)}</span>
);

export default VideoDurationBadge;
