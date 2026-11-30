import { LuCalendarClock, LuCheckCheck, LuPresentation, LuUserX } from "react-icons/lu";
import {
  RESULT_BADGES,
  type ProjectStatusBadge,
} from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectResourcePage/constants/projectStatusBadge.config";
import type { PresentationProjectStatus } from "@/features/presentations/types/presentation.types";

// Fonte única do badge de status do projeto da apresentação: os resultados (em avaliação/avaliado/incompleto/
// não avaliado) são os mesmos do projeto de evento; agendado, a vez do modo sequencial e "não apresentou" são próprios daqui.
type OwnStatus = "scheduled" | "presenting" | "presented" | "no_show";

const OWN_BADGES: Record<OwnStatus, ProjectStatusBadge> = {
  scheduled: { label: "Agendado", variant: "info", icon: LuCalendarClock },
  presenting: { label: "Apresentando", variant: "purple", icon: LuPresentation },
  presented: { label: "Apresentado", variant: "neutral", icon: LuCheckCheck },
  no_show: { label: "Não apresentou", variant: "danger", icon: LuUserX },
};

export function getPresentationProjectStatusDisplay(status: PresentationProjectStatus = "scheduled"): ProjectStatusBadge {
  if (status === "scheduled" || status === "presenting" || status === "presented" || status === "no_show") return OWN_BADGES[status];
  return RESULT_BADGES[status] ?? OWN_BADGES.scheduled;
}
