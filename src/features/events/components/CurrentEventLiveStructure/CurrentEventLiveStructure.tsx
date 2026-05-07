import { CurrentEventLiveProvider } from "../../contexts/CurrentLiveEventContext/CurrentEventLiveProvider";
import CurrentEventLiveLayout from "./layout/CurrentEventLiveLayout";

const CurrentEventLivePageStructure = () => {
  return (
    <CurrentEventLiveProvider>
      <CurrentEventLiveLayout />
    </CurrentEventLiveProvider>
  );
};

export default CurrentEventLivePageStructure;