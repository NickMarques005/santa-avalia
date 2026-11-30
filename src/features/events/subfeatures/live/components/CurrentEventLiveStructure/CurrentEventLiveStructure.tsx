import { CurrentEventLiveProvider } from "../../contexts/CurrentLiveEventContext/CurrentEventLiveProvider";
import { CurrentEventLiveSocketProvider } from "../../contexts/CurrentEventLiveSocketContext";
import { LiveLifecycleProvider } from "../../contexts/LiveLifecycleContext";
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
