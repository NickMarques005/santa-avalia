import { AppSidebarProvider } from "../../contexts/AppSidebarContext";
import AppLayout from "./layout";

const AppPageStructure = () => {

    return (
        <AppSidebarProvider>
            <AppLayout/>
        </AppSidebarProvider>
    )
}

export default AppPageStructure;