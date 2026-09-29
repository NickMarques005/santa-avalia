import React from "react";
import EventPeriodFormSection from "@/features/events/components/forms/EventPeriodFormSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import FormViewContainer from "@/shared/components/composition/container/FormViewContainer";

const EditPeriodView: React.FC = () => (
  <FormViewContainer>
    <CustomWrapper>
      <EventPeriodFormSection />
    </CustomWrapper>
  </FormViewContainer>
);

export default EditPeriodView;
