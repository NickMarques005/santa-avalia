import React from "react";
import GoogleFormsPickerView from "./GoogleFormsPickerView";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";

const GoogleFormsView: React.FC = () => {
  const { state, actions } = useBuilderFormSelection();

  return (
    <GoogleFormsPickerView
      isAuthenticated={state.googleAuth.isAuthenticated}
      isAuthenticating={state.isAuthenticating}
      isPickerBusy={state.isGooglePickerBusy}
      pickedForms={state.pickedGoogleForms}
      onConnect={actions.openGooglePicker}
      onPickMore={actions.openGooglePicker}
      onPasteLink={actions.pasteGoogleFormLink}
      onRemove={actions.removePickedGoogleForm}
      onDisconnect={actions.disconnectGoogle}
    />
  );
};
export default GoogleFormsView;
