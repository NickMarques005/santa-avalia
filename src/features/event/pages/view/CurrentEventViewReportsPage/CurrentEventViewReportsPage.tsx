import React, { useEffect } from "react";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import FormGroup from "@/shared/components/form/FormGroup";
import { useCurrentEventView } from "@/features/event/contexts/CurrentEventViewContext/useCurrentEventView";
import styles from "./CurrentEventViewReportsPage.module.scss";
import EventReportsGrid from "../../../components/view/reports/EventReportsGrid";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import MobileEventReportsList from "../../../components/view/reports/MobileEventReportsList";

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
    <FormCustomWrapper className={styles.wrapper}>
      <FormGroup
        title="Relatórios do Evento"
        groupIcon="FaChartBar"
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
          {
            isTabletSmallDown ?
              <MobileEventReportsList
                reports={eventReports ?? []}
                onClickReport={handleOpenReport}
              /> :
              <EventReportsGrid
                reports={eventReports ?? []}
                onClickReport={handleOpenReport}
              />}
        </div>
      </FormGroup>
    </FormCustomWrapper>
  );
};

export default CurrentEventViewReportsPage;