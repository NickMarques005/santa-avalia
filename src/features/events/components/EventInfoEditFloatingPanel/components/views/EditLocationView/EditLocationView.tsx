import React from "react";
import EventLocationFormSection from "@/features/events/components/forms/EventLocationFormSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import FormViewContainer from "@/shared/components/composition/container/FormViewContainer";

const EditLocationView: React.FC = () => (
  <FormViewContainer>
    <CustomWrapper>
      <EventLocationFormSection showCoordinates />
    </CustomWrapper>
  </FormViewContainer>
);

export default EditLocationView;
