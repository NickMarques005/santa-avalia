import React from "react";
import CreateEventPanelController from "./CreateEventPanelController";
import SignOutConfirmationPanelController from "./SignOutPanelController";

const AppPanelControllerGroup: React.FC = () => {
  return (
    <>
      <CreateEventPanelController />
      <SignOutConfirmationPanelController />
    </>
  );
};

export default AppPanelControllerGroup;
