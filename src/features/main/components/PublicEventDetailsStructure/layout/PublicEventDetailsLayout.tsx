import React from "react";
import { Outlet } from "react-router-dom";
import styles from "./PublicEventDetailsLayout.module.scss";
import { usePublicEventDetails } from "@/features/main/contexts/PublicEventDetailsContext";
import PublicEventDetailsNotFoundFallback from "../components/PublicEventDetailsFallback";
import PublicEventDetailsTabBar from "../components/PublicEventDetailsTabBar";
import PublicEventDetailsHeader from "../components/PublicEventDetailsHeader";
import SkeletonPublicEventDetailsLayout from "../components/SkeletonPublicEventDetailsLayout/SkeletonPublicEventDetailsLayout";

const PublicEventDetailsLayout: React.FC = () => {
  const { eventDetails, isLoading, error } = usePublicEventDetails();

  if (isLoading) {
    return <SkeletonPublicEventDetailsLayout />;
  }

  return (
    <>
      {!error && (
        <PublicEventDetailsHeader
          eventDetails={eventDetails}
          isLoading={false}
        />
      )}

      {!error && eventDetails && (
        <div className={styles.tabBarWrapper}>
          <div className={styles.tabBarInner}>
            <PublicEventDetailsTabBar />
          </div>
        </div>
      )}

      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          {error || !eventDetails ? (
            <div className={styles.fallbackWrapper}>
              <PublicEventDetailsNotFoundFallback />
            </div>
          ) : (
            <Outlet />
          )}
        </div>
      </div>
    </>
  );
};

export default PublicEventDetailsLayout;