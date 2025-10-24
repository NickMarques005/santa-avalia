import React from "react";
import { useCurrentEventView } from "@/features/event/contexts/CurrentEventViewContext/useCurrentEventView";
import styles from "./CurrentEventViewGeneralPage.module.scss";

import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import BasicInfoSection from "../../../components/view/general/GeneralSections/BasicInfoSection";
import PeriodSection from "../../../components/view/general/GeneralSections/PeriodSection";
import LocationSection from "../../../components/view/general/GeneralSections/LocationSection";
import ResourcesSection from "../../../components/view/general/GeneralSections/ResourcesSection";
import StatusSection from "../../../components/view/general/GeneralSections/StatusSection";

const CurrentEventViewGeneralPage: React.FC = () => {
  const { publicEvent, compactResources } = useCurrentEventView();

  if (!publicEvent) {
    return null;
  }

  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <FormCustomWrapper>
          <StatusSection publicEvent={publicEvent} />
        </FormCustomWrapper>

        <FormCustomWrapper>
          <BasicInfoSection publicEvent={publicEvent} />
        </FormCustomWrapper>

        {publicEvent.period && (
          <FormCustomWrapper>
            <PeriodSection period={publicEvent.period} />
          </FormCustomWrapper>
        )}
        {publicEvent.location && (
          <FormCustomWrapper>
            <LocationSection location={publicEvent.location} />
          </FormCustomWrapper>
        )}

        <FormCustomWrapper>
          <ResourcesSection publicEvent={publicEvent} resources={compactResources} />
        </FormCustomWrapper>
      </div>
    </div>
  );
};

export default CurrentEventViewGeneralPage;