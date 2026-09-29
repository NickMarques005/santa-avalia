import React from "react";
import FormViewContainer from "@/shared/components/composition/container/FormViewContainer";
import BasicInfoSection from "./components/BasicInfoSection";
import EventPeriodFormSection from "@/features/events/components/forms/EventPeriodFormSection";
import EventLocationFormSection from "@/features/events/components/forms/EventLocationFormSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";

const GeneralEventView: React.FC = () => {
  return (
    <FormViewContainer>
      <CustomWrapper>
        <BasicInfoSection />
      </CustomWrapper>

      <CustomWrapper>
        <EventPeriodFormSection />
      </CustomWrapper>

      <CustomWrapper>
        <EventLocationFormSection />
      </CustomWrapper>
    </FormViewContainer>
  );
};

export default GeneralEventView;
