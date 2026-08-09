import { LuUsers, LuFilePenLine, LuSparkles } from "react-icons/lu";
import { FormBuilderBannerStats, FormBuilderStatCardData } from "../types/form-builder-overview.types";


export function buildFormBuilderStatCards(
  stats: FormBuilderBannerStats,
): FormBuilderStatCardData[] {
  return [
    {
      icon: LuUsers,
      tone: "red",
      value: String(stats.buildingNowCount),
      valueLabel: "construindo agora",
      title: "Sessões de Edição Ativas",
      description:
        "Formulários sendo editados neste momento, em toda a plataforma.",
      trend: stats.buildingNowTrend,
    },
    {
      icon: LuFilePenLine,
      tone: "amber",
      value: String(stats.openDraftsCount),
      valueLabel: "rascunhos",
      title: "Rascunhos em Aberto",
      description:
        "Formulários iniciados e ainda não publicados, de qualquer avaliador.",
      trend: stats.openDraftsTrend,
    },
    {
      icon: LuSparkles,
      tone: "violet",
      value: String(stats.popularTemplatesThisWeekCount),
      valueLabel: "templates",
      title: "Templates Mais Usados",
      description: "Modelos aplicados com mais frequência nesta semana.",
      trend: stats.popularTemplatesTrend,
    },
  ];
}
