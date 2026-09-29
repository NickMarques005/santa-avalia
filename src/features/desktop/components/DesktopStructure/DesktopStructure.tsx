import { DesktopSidebarProvider } from "@/features/desktop/contexts/DesktopSidebarContext";
import { DesktopContentScrollProvider } from "@/features/desktop/contexts/DesktopContentScrollContext";
import DesktopLayout from "./layout";

const DesktopPageStructure = () => {

    return (
        <DesktopSidebarProvider>
            <DesktopContentScrollProvider>
                <DesktopLayout/>
            </DesktopContentScrollProvider>
        </DesktopSidebarProvider>
    )
}

export default DesktopPageStructure;