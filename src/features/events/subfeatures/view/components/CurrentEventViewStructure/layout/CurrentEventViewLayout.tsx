import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./CurrentEventViewLayout.module.scss";
import { Outlet } from "react-router-dom";
import CurrentEventViewHeader from "../components/CurrentEventViewHeader";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import CurrentEventViewNotFoundFallback from "../components/CurrentEventViewFallback";
import { useCurrentEventView } from "@/features/events/subfeatures/view/contexts/CurrentEventViewContext/useCurrentEventView";
import { useCurrentEventViewActions } from "../hooks/useCurrentEventViewActions";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";

const CurrentEventViewLayout: React.FC = () => {
  const { eventView, isLoading, error } = useCurrentEventView();
  const {
    primaryAction,
    secondaryActions,
    handleSecondaryAction,
    isSaved,
    confirmationProps,
  } = useCurrentEventViewActions();

  const renderContent = () => {
    if (isLoading) {
      return (
        <div
          className={styles.fallbackContent}
          aria-busy="true"
          aria-live="polite"
        >
          <BaseLoader size={36} color="#999" />
        </div>
      );
    }

    if (error) {
      return (
        <div className={styles.fallbackContent}>
          <CurrentEventViewNotFoundFallback />
        </div>
      );
    }

    return <Outlet />;
  };

  return (
    <>
      <ScreenFrame
        header={
          !error && (
            <CurrentEventViewHeader
              eventView={eventView}
              isLoading={isLoading}
              primaryAction={primaryAction}
              secondaryActions={secondaryActions}
              onSecondaryAction={handleSecondaryAction}
              isSaved={isSaved}
            />
          )
        }
      >
        <div className={styles.contentArea}>{renderContent()}</div>
      </ScreenFrame>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default CurrentEventViewLayout;
