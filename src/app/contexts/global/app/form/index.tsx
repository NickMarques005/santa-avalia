import { ReactNode } from "react";
import { CreateFormPanelProvider } from "./CreateFormPanelContext";
import { LinkFormToEventsProvider } from "@/features/form/contexts/LinkFormToEventsContext";
import { FormGlobalSettingsProvider } from "./FormGlobalSettingsContext";

export const FormProviderGroup = ({ children }: { children: ReactNode }) => (
  <CreateFormPanelProvider>
    <LinkFormToEventsProvider>
      <FormGlobalSettingsProvider>{children}</FormGlobalSettingsProvider>
    </LinkFormToEventsProvider>
  </CreateFormPanelProvider>
);
