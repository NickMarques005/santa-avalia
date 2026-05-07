import React, { useEffect } from "react";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import styles from "./CurrentEventViewReportsPage.module.scss";
import EventReportsGrid from "./components/EventReportsGrid";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import MobileEventReportsList from "./components/MobileEventReportsList";
import { useCurrentEventView } from "@/features/events/contexts/CurrentEventViewContext/useCurrentEventView";
import { FaChartBar } from "react-icons/fa6";

const CurrentEventViewReportsPage: React.FC = () => {
  const {
    publicEvent,
    eventReports,
    eventReportsTotal,
    fetchEventReports,
    isLoading,
  } = useCurrentEventView();
  const { isTabletSmallDown } = useResponsive();
  useEffect(() => {
    if (!eventReports) {
      fetchEventReports().catch(console.error);
    }
  }, [eventReports, fetchEventReports]);
  if (!publicEvent && isLoading) return null;
  const handleOpenReport = (id?: string) => {
    console.log("open report", id);
  };
  const total = eventReportsTotal ?? eventReports?.length ?? 0;
  return (
    <CustomWrapper className={styles.wrapper}>
      <ContentGroup
        title="Relatórios do Evento"
        groupIcon={<FaChartBar color="currentColor" />}
        groupIconSize={20}
        hasDivider={true}
        className={styles.group}
        smallContent={
          <div className={styles.headerSmall}>
            <small className={styles.totalText}>
              {total} relatório{total !== 1 ? "s" : ""}
            </small>
          </div>
        }
      >
        <div className={styles.inner}>
          {isTabletSmallDown ? (
            <MobileEventReportsList
              reports={eventReports ?? []}
              onClickReport={handleOpenReport}
            />
          ) : (
            <EventReportsGrid
              reports={eventReports ?? []}
              onClickReport={handleOpenReport}
            />
          )}
        </div>
      </ContentGroup>
    </CustomWrapper>
  );
};

export default CurrentEventViewReportsPage;
