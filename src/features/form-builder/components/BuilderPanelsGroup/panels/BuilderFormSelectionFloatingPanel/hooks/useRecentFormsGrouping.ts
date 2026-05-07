import { getRecentTimeGroup, getRecentTimeGroupLabel } from "@/features/form-builder/helpers/import/formGrouping.helper";
import { GroupedRecentForms } from "@/shared/types/features/builder/form-builder-import.types";
import { ImportableFormItem } from "@/shared/types/features/form/form.item.types";
import { RecentTimeGroup } from "@/shared/types/time/time-group.types";
import { useMemo } from "react";

export const useRecentFormsGrouping = (
  forms: ImportableFormItem[]
): GroupedRecentForms[] => {
  return useMemo(() => {
    const groups: Record<RecentTimeGroup, ImportableFormItem[]> = {
      today: [],
      yesterday: [],
      thisWeek: [],
      thisMonth: [],
      thisSemester: [],
      thisYear: [],
      older: [],
    };

    // Agrupa formulários
    forms.forEach((form) => {
      const group = getRecentTimeGroup(form.updatedAt);
      groups[group].push(form);
    });

    // Converte para array ordenado (do mais recente para o mais antigo)
    const orderedGroups: RecentTimeGroup[] = [
      "today",
      "yesterday",
      "thisWeek",
      "thisMonth",
      "thisSemester",
      "thisYear",
      "older",
    ];

    return orderedGroups
      .filter((group) => groups[group].length > 0)
      .map((group) => ({
        group,
        label: getRecentTimeGroupLabel(group),
        forms: groups[group].sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        ),
      }));
  }, [forms]);
};