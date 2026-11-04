import React from "react";
import { Outlet } from "react-router-dom";
import styles from "./PublicEventDetailsLayout.module.scss";
import { usePublicEventDetails } from "@/features/main/contexts/PublicEventDetailsContext";
import PublicEventDetailsNotFoundFallback from "../components/PublicEventDetailsFallback";
import PublicEventDetailsTabBar from "../components/PublicEventDetailsTabBar";
import PublicEventDetailsHeader from "../components/PublicEventDetailsHeader";
import SkeletonPublicEventDetailsLayout from "../components/SkeletonPublicEventDetailsLayout/SkeletonPublicEventDetailsLayout";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";

const PublicEventDetailsLayout: React.FC = () => {
  const { eventDetails, isLoading, error, notFound, refetch, isRefetching } = usePublicEventDetails();

  if (isLoading) {
    return <SkeletonPublicEventDetailsLayout />;
  }

  return (
    <>
      {eventDetails && <PublicEventDetailsHeader eventDetails={eventDetails} isLoading={false} />}

      {eventDetails && (
        <div className={styles.tabBarWrapper}>
          <div className={styles.tabBarInner}>
            <PublicEventDetailsTabBar />
          </div>
        </div>
      )}

      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          {eventDetails ? (
            <Outlet />
          ) : (
            <div className={styles.fallbackWrapper}>
              {/* 404 e falha de rede/429 são coisas diferentes: só o 1º é "não encontrado". */}
              {notFound ? (
                <PublicEventDetailsNotFoundFallback />
              ) : (
                <PublicRequestErrorState
                  error={error}
                  subject="o evento"
                  onRetry={refetch}
                  isRetrying={isRefetching}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PublicEventDetailsLayout;
