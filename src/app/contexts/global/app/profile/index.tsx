import { ReactNode } from "react";
import { ViewedProfileProvider } from "./ViewedProfileContext/ViewedProfileProvider";

export const ProfileProviderGroup = ({ children }: { children: ReactNode }) => (
    <ViewedProfileProvider>
        {children}
    </ViewedProfileProvider>
);