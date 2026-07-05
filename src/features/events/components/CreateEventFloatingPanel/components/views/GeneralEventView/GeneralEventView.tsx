import React from "react";
import styles from "./GeneralEventView.module.scss";
import BasicInfoSection from "./components/BasicInfoSection";
import PeriodSection from "./components/PeriodSection";
import LocalSection from "./components/LocationSection/LocationSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";

const GeneralEventView: React.FC = () => {
  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <CustomWrapper>
          <BasicInfoSection />
        </CustomWrapper>

        <CustomWrapper>
          <PeriodSection />
        </CustomWrapper>

        <CustomWrapper>
          <LocalSection />
        </CustomWrapper>
      </div>
    </div>
  );
};

export default GeneralEventView;
