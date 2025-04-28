import { DesktopSidebarProvider } from "@/providers/app/DesktopSideBarProvider";
import DesktopLayout from "./layout";


const DesktopPageStructure = () => {

    
    return (
        <DesktopSidebarProvider>
            <DesktopLayout/>
        </DesktopSidebarProvider>
    )
}

export default DesktopPageStructure;