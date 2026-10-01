import { CurrentEventLiveProvider } from "../../contexts/live/CurrentLiveEventContext/CurrentEventLiveProvider";
import { CurrentEventLiveSocketProvider } from "../../contexts/live/CurrentEventLiveSocketContext";
import { LiveLifecycleProvider } from "../../contexts/live/LiveLifecycleContext";
import CurrentEventLiveLayout from "./layout/CurrentEventLiveLayout";

const CurrentEventLivePageStructure = () => {
  return (
    <CurrentEventLiveProvider>
      <CurrentEventLiveSocketProvider>
        <LiveLifecycleProvider>
          <CurrentEventLiveLayout />
        </LiveLifecycleProvider>
      </CurrentEventLiveSocketProvider>
    </CurrentEventLiveProvider>
  );
};

export default CurrentEventLivePageStructure;
