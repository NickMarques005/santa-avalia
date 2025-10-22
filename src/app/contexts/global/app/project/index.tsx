import { ReactNode } from "react";
import { MyProjectsProvider } from "./MyProjects";

export const ProjectProviderGroup = ({ children }: { children: ReactNode }) => (
    <MyProjectsProvider>
        {children}
    </MyProjectsProvider>
);