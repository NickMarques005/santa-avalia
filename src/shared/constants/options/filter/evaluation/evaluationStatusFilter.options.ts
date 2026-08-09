import { EvaluationStatusFilterValue } from "@/features/evaluations/types/evaluation.filter.types";
import { FilterOption } from "@/shared/types/components/filter.types";
import {
  TbCircleCheck,
  TbCircleX,
  TbListCheck,
  TbLoader2,
  TbPlayerPause,
  TbPlayerPlay,
} from "react-icons/tb";

export const evaluationStatusFilterOptions: FilterOption<EvaluationStatusFilterValue>[] =
  [
    { label: "Todas", value: "all", icon: TbListCheck },
    { label: "Disponíveis", value: "available", icon: TbPlayerPlay },
    { label: "Em Progresso", value: "in_progress", icon: TbLoader2 },
    { label: "Pausadas", value: "paused", icon: TbPlayerPause },
    { label: "Concluídas", value: "completed", icon: TbCircleCheck },
    { label: "Não Avaliadas", value: "not_evaluated", icon: TbCircleX },
  ];
