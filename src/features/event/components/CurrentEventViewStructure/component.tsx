import { CurrentEventViewProvider } from "../../contexts/CurrentEventViewContext/CurrentEventViewProvider";
import CurrentEventViewLayout from "./layout";

const CurrentEventViewPageStructure = () => {

    return (
        <CurrentEventViewProvider>
            <CurrentEventViewLayout/>
        </CurrentEventViewProvider>
    )
}

export default CurrentEventViewPageStructure;