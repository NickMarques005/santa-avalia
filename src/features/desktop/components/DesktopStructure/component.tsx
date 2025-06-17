import { DesktopSidebarProvider } from "@/app/providers/app/DesktopSideBarProvider";
import DesktopLayout from "./structure";

const DesktopPageStructure = () => {

    return (
        <DesktopSidebarProvider>
            <DesktopLayout/>
        </DesktopSidebarProvider>
    )
}

export default DesktopPageStructure;