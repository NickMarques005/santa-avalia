import { CurrentEventLiveProvider } from "../../contexts/live/CurrentLiveEventContext/CurrentEventLiveProvider";
import { CurrentEventLiveSocketProvider } from "../../contexts/live/CurrentEventLiveSocketContext";
import CurrentEventLiveLayout from "./layout/CurrentEventLiveLayout";

const CurrentEventLivePageStructure = () => {
  return (
    <CurrentEventLiveProvider>
      <CurrentEventLiveSocketProvider>
        <CurrentEventLiveLayout />
      </CurrentEventLiveSocketProvider>
    </CurrentEventLiveProvider>
  );
};

export default CurrentEventLivePageStructure;