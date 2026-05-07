import { FormToolbarAction, FormToolbarActionType } from "@/shared/types/features/builder/form-builder-actions.types";

export interface FormToolbarActionsContextValue {
  actions: FormToolbarAction[];
  handleAction: (actionId: FormToolbarActionType) => void;
  isActionDisabled: (actionId: FormToolbarActionType) => boolean;
}

export interface FormToolbarActionsProviderProps {
  children: React.ReactNode;
}
