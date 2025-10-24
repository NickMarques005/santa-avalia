import { CurrentEventViewProvider } from "../../../../contexts/CurrentEventViewContext/CurrentEventViewProvider";
import CurrentEventViewLayout from "./layout/CurrentEventViewLayout";

const CurrentEventViewPageStructure = () => {

    return (
        <CurrentEventViewProvider>
            <CurrentEventViewLayout/>
        </CurrentEventViewProvider>
    )
}

export default CurrentEventViewPageStructure;