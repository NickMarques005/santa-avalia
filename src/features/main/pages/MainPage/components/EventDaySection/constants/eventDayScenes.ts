import { ComponentType } from "react";
import { EventDayCardId } from "../../../constants/previewSlots";
import SessionFirstScene from "../components/EventDayIllustration/scenes/SessionFirstScene";
import FeedScene from "../components/EventDayIllustration/scenes/FeedScene";
import TimerScene from "../components/EventDayIllustration/scenes/TimerScene";
import AutoLifecycleScene from "../components/EventDayIllustration/scenes/AutoLifecycleScene";
import GuestLinkScene from "../components/EventDayIllustration/scenes/GuestLinkScene";
import IncidentsScene from "../components/EventDayIllustration/scenes/IncidentsScene";

// Ilustração em código de cada card; quem ainda não tem cena mostra o placeholder
export const EVENT_DAY_SCENES: Partial<Record<EventDayCardId, ComponentType>> = {
  sessionFirst: SessionFirstScene,
  feed: FeedScene,
  timer: TimerScene,
  autoLifecycle: AutoLifecycleScene,
  guestLink: GuestLinkScene,
  incidents: IncidentsScene,
};
