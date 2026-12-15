import { ComponentType } from "react";
import { WorkflowStepId } from "../../../constants/previewSlots";
import CreateEventScene from "../components/WorkflowIllustration/scenes/CreateEventScene";
import CreateProjectsScene from "../components/WorkflowIllustration/scenes/CreateProjectsScene";
import BuildFormScene from "../components/WorkflowIllustration/scenes/BuildFormScene";
import EvaluateScene from "../components/WorkflowIllustration/scenes/EvaluateScene";

// Ilustração em código de cada passo
export const WORKFLOW_SCENES: Record<WorkflowStepId, ComponentType> = {
  event: CreateEventScene,
  projects: CreateProjectsScene,
  form: BuildFormScene,
  evaluate: EvaluateScene,
};
