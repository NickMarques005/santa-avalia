import React from "react";
import clsx from "clsx";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import styles from "./EventsHeroSkeleton.module.scss";

interface EventsHeroSkeletonProps {
  /** "fallback": altura do banner sem eventos (2/3 do hero). */
  size?: "hero" | "fallback";
}

/** Placeholder do topo de /eventos (hero ou fallback): mesma altura, a página não "pula". */
const EventsHeroSkeleton: React.FC<EventsHeroSkeletonProps> = ({ size = "hero" }) => (
  <div className={clsx(styles.skeleton, styles[size])} aria-busy="true">
    <SkeletonBox height="100%" radius={0} />
  </div>
);

export default EventsHeroSkeleton;
