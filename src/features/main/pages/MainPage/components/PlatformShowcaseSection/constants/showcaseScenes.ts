import { ComponentType } from "react";
import { ShowcaseTabId } from "../../../constants/previewSlots";
import EvaluationsScene from "../components/ShowcaseIllustration/scenes/EvaluationsScene";
import EventsScene from "../components/ShowcaseIllustration/scenes/EventsScene";
import ProjectsScene from "../components/ShowcaseIllustration/scenes/ProjectsScene";
import ReportsScene from "../components/ShowcaseIllustration/scenes/ReportsScene";

// Ilustração em código de cada aba
export const SHOWCASE_SCENES: Record<ShowcaseTabId, ComponentType> = {
  evaluations: EvaluationsScene,
  events: EventsScene,
  projects: ProjectsScene,
  reports: ReportsScene,
};
