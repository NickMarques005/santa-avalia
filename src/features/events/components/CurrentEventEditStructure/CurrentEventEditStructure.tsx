import React, { useRef } from "react";
import { Outlet } from "react-router-dom";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import styles from "./CurrentEventEditStructure.module.scss";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import clsx from "clsx";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import CurrentEventEditNotFoundFallback from "../CurrentEventEditFallback";
import useMinimumDurationLoading from "@/shared/hooks/loading/useMinimumDurationLoading";
import { CurrentEventEditStructureProps } from "./types";
import CurrentEventEditHeader from "../CurrentEventEditHeader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import MobileCurrentEventEditHeader from "../CurrentEventEditHeader/components/MobileCurrentEventEditHeader";
import {
  DEFAULT_DESKTOP_HEADER_COLLAPSED_HEIGHT,
  DEFAULT_DESKTOP_HEADER_EXPANDED_HEIGHT,
  DEFAULT_LAPTOP_HEADER_EXPANDED_HEIGHT,
} from "../CurrentEventEditHeader/hooks/useCurrentEventHeaderAnimation";
import {
  MOBILE_HEADER_COLLAPSED_HEIGHT,
  MOBILE_HEADER_EXPANDED_HEIGHT,
} from "../CurrentEventEditHeader/hooks/useMobileCurrentEventHeaderAnimation";
import { EditEventSettingsProvider } from "../../contexts/EditEventSettingsContext";
import { useCustomLayoutConfig } from "@/features/app/hooks/useAppLayoutConfig";
import { useCurrentEvent } from "../../contexts/CurrentEventContext";
import { useCurrentEventActions } from "../../hooks/useCurrentEventActions";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

const CurrentEventEditStructure: React.FC<CurrentEventEditStructureProps> = ({
  children,
}) => {
  const { isTabletDown, isLaptopLargeDown } = useResponsive();
  const PAGE_GAP = isTabletDown ? 10 : 20;
  const CUSTOM_DESKTOP_HEADER_HEIGHT = isLaptopLargeDown
    ? DEFAULT_LAPTOP_HEADER_EXPANDED_HEIGHT
    : DEFAULT_DESKTOP_HEADER_EXPANDED_HEIGHT;

  useCustomLayoutConfig({ hideMobileHeader: true });

  const collapsedHeight = isTabletDown
    ? MOBILE_HEADER_COLLAPSED_HEIGHT
    : DEFAULT_DESKTOP_HEADER_COLLAPSED_HEIGHT;
  const expandedHeight = isTabletDown
    ? MOBILE_HEADER_EXPANDED_HEIGHT
    : CUSTOM_DESKTOP_HEADER_HEIGHT;

  const pageRef = useRef<HTMLDivElement | null>(null);
  const progressMotion = useMotionValue(0);
  const paddingRange = useTransform(
    progressMotion,
    [0, 1],
    [collapsedHeight + PAGE_GAP, expandedHeight + PAGE_GAP],
  );
  const paddingSpring = useSpring(paddingRange, {
    stiffness: 170,
    damping: 26,
  });

  const { isLoading: rawLoading, error, currentEvent } = useCurrentEvent();
  const isLoading = useMinimumDurationLoading(rawLoading, 500);

  const { handleVisualize, handleEdit, handleShare, handleHeaderMoreAction } =
    useCurrentEventActions({
      eventSlug: currentEvent?.event?.slug,
      eventId: currentEvent?.event?.id,
    });

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className={styles.fallbackContent}>
          <BaseLoader size={32} color={"#999"} />
        </div>
      );
    }

    if (error) {
      return (
        <div className={styles.fallbackContent}>
          <CurrentEventEditNotFoundFallback />
        </div>
      );
    }

    return children ?? <Outlet />;
  };

  return (
    <EditEventSettingsProvider initialSettings={currentEvent?.event?.settings}>
      <div className={styles.page} ref={pageRef}>
        {isTabletDown ? (
          <MobileCurrentEventEditHeader
            isLoading={isLoading}
            notFound={!!error && !isLoading}
            currentEvent={currentEvent}
            progressMotion={progressMotion}
            backTo={CompleteDesktopPaths.WORKSPACE_MY_EVENTS}
            onVisualize={handleVisualize}
            onShare={handleShare}
            onMoreAction={handleHeaderMoreAction}
          />
        ) : (
          <CurrentEventEditHeader
            isLoading={isLoading}
            wrapperRef={pageRef}
            progressMotion={progressMotion}
            currentEvent={currentEvent}
            notFound={!!error && !isLoading}
            height={expandedHeight}
            onVisualize={handleVisualize}
            onEdit={handleEdit}
            onShare={handleShare}
            onMoreAction={handleHeaderMoreAction}
          />
        )}
        <motion.section
          className={clsx(baseStyles.container, styles.contentSection)}
          style={{ paddingTop: paddingSpring }}
        >
          <div className={clsx(baseStyles.wrapper)}>
            <div className={clsx(baseStyles.contentBox)}>{renderContent()}</div>
          </div>
        </motion.section>
      </div>
    </EditEventSettingsProvider>
  );
};

export default CurrentEventEditStructure;
