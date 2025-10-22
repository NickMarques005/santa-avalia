import React from "react";
import styles from "./GeneralEventView.module.scss";
import BasicInfoSection from "./components/BasicInfoSection";
import PeriodSection from "./components/PeriodSection";
import LocalSection from "./components/LocationSection/component";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";

const GeneralEventView: React.FC = () => {

  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <FormCustomWrapper>
          <BasicInfoSection />
        </FormCustomWrapper>

        <FormCustomWrapper>
          <PeriodSection />
        </FormCustomWrapper>

        <FormCustomWrapper>
          <LocalSection />
        </FormCustomWrapper>
      </div>
    </div>
  );
};

export default GeneralEventView;