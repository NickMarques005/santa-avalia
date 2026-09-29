import { CurrentEventViewProvider } from "../../contexts/view/CurrentEventViewContext/CurrentEventViewProvider";
import CurrentEventViewLayout from "./layout/CurrentEventViewLayout";

const CurrentEventViewPageStructure = () => {

    return (
        <CurrentEventViewProvider>
            <CurrentEventViewLayout/>
        </CurrentEventViewProvider>
    )
}

export default CurrentEventViewPageStructure;