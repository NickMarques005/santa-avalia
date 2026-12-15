import { ComponentType } from "react";
import { FormFeatureId } from "../../../constants/previewSlots";
import { BuilderTabId } from "./formsIllustrationMocks";
import EditingScene from "../components/FormsIllustration/scenes/EditingScene";
import ScoringScene from "../components/FormsIllustration/scenes/ScoringScene";
import CollaborationScene from "../components/FormsIllustration/scenes/CollaborationScene";
import TemplatesScene from "../components/FormsIllustration/scenes/TemplatesScene";

// Aba do builder ativa em cada item do accordion e a cena desenhada sobre a
// moldura
export const FORMS_SCENES: Record<FormFeatureId, { tab: BuilderTabId; Scene: ComponentType }> = {
  editing: { tab: "form", Scene: EditingScene },
  scoring: { tab: "form", Scene: ScoringScene },
  collaboration: { tab: "form", Scene: CollaborationScene },
  templates: { tab: "templates", Scene: TemplatesScene },
};
