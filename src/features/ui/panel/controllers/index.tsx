import React from "react";
import CreateEventPanelController from "./CreateEventPanelController";
import CreateFormPanelController from "./CreateFormPanelController";
import LinkFormToEventsPanelController from "./LinkFormToEventsPanelController";
import SignOutConfirmationPanelController from "./SignOutPanelController";

const AppPanelControllerGroup: React.FC = () => {
  return (
    <>
      <CreateEventPanelController />
      <CreateFormPanelController />
      <LinkFormToEventsPanelController />
      <SignOutConfirmationPanelController />
    </>
  );
};

export default AppPanelControllerGroup;
