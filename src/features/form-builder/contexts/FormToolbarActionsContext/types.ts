import { FormToolbarAction, FormToolbarActionType } from "@/features/form-builder/types/form-builder-actions.types";

export interface FormToolbarActionsContextValue {
  actions: FormToolbarAction[];
  handleAction: (actionId: FormToolbarActionType) => void;
  isActionDisabled: (actionId: FormToolbarActionType) => boolean;
}

export interface FormToolbarActionsProviderProps {
  children: React.ReactNode;
}
