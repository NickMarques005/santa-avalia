import React from "react";
import CreateEventPanelController from "./CreateEventPanelController";
import CreateFormPanelController from "./CreateFormPanelController";
import LinkFormToEventsPanelController from "./LinkFormToEventsPanelController";
import SignOutConfirmationPanelController from "./SignOutPanelController";
import GenerateReportPanelController from "./GenerateReportPanelController";

const AppPanelControllerGroup: React.FC = () => {
  return (
    <>
      <CreateEventPanelController />
      <CreateFormPanelController />
      <LinkFormToEventsPanelController />
      <GenerateReportPanelController />
      <SignOutConfirmationPanelController />
    </>
  );
};

export default AppPanelControllerGroup;
