import { DesktopSidebarProvider } from "@/features/desktop/contexts/DesktopSidebarContext";
import DesktopLayout from "./layout";

const DesktopPageStructure = () => {

    return (
        <DesktopSidebarProvider>
            <DesktopLayout/>
        </DesktopSidebarProvider>
    )
}

export default DesktopPageStructure;