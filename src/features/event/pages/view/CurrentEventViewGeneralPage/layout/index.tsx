// CurrentEventViewGeneralLayout.tsx
import React from "react";
import { useCurrentEventView } from "@/features/event/contexts/CurrentEventViewContext/useCurrentEventView";
import styles from "./CurrentEventViewGeneralLayout.module.scss";

import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import BasicInfoSection from "../components/sections/BasicInfoSection";
import PeriodSection from "../components/sections/PeriodSection";
import LocationSection from "../components/sections/LocationSection";
import ResourcesSection from "../components/sections/ResourcesSection";
import StatusSection from "../components/sections/StatusSection";

const CurrentEventViewGeneralLayout: React.FC = () => {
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

export default CurrentEventViewGeneralLayout;