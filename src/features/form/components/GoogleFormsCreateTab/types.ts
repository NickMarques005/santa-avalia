import { PickedGoogleForm } from "@/shared/types/google-forms/google-picker.types";

export interface GoogleFormsCreateTabProps {
  isAuthenticated: boolean;
  isAuthenticating: boolean;
  isPickerBusy: boolean;
  pickedForm: PickedGoogleForm | null;
  onConnect: () => void;
  onPasteLink: (urlOrId: string) => void | Promise<void>;
  onRemovePicked: () => void;
  onDisconnect: () => void;
}
