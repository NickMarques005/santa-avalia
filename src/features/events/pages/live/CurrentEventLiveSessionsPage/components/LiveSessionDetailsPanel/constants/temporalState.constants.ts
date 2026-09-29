import { TbCircleCheck, TbHourglassEmpty } from "react-icons/tb";
import type { IconType } from "react-icons";
import type { OccurrenceTemporalState } from "@/features/events/types/event.live.evaluation.types";
import { FaFire } from "react-icons/fa6";

interface TemporalStateMeta {
  label: string;
  className: "active" | "future" | "ended";
  // Ao vivo usa o ícone preenchido (fogo); os demais usam outline.
  icon: IconType;
}

export const TEMPORAL_STATE_META: Record<
  OccurrenceTemporalState,
  TemporalStateMeta
> = {
  active: {
    label: "Ao vivo",
    className: "active",
    icon: FaFire,
  },
  future: {
    label: "Em breve",
    className: "future",
    icon: TbHourglassEmpty,
  },
  ended: {
    label: "Encerrada",
    className: "ended",
    icon: TbCircleCheck,
  },
};
