import React, { useCallback, useMemo, useState } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import { TemplateSelectionContext } from "./TemplateSelectionContext";
import {
  TemplateBulkIntent,
  TemplateSelectionContextValue,
  TemplateSelectionProviderProps,
} from "./types";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";

// Montado uma única vez acima de TemplateRoutes (não dentro de
// TemplatesStructure, que é instanciado de novo a cada troca de aba/rota —
// ver TemplateRoutes.tsx) pra que a seleção sobreviva à navegação entre
// disciplinas/formulários/relatórios.
export const TemplateSelectionProvider: React.FC<TemplateSelectionProviderProps> = ({
  children,
}) => {
  const disciplines = useSelection<string>();
  const forms = useSelection<string>();
  const reports = useSelection<string>();

  const [pendingIntent, setPendingIntent] = useState<TemplateBulkIntent | null>(null);
  const selectionMode = pendingIntent !== null;

  const startBulkIntent = useCallback((intent: TemplateBulkIntent) => {
    setPendingIntent(intent);
  }, []);

  const cancelBulkIntent = useCallback(() => {
    setPendingIntent(null);
    disciplines.deselectAll();
    forms.deselectAll();
    reports.deselectAll();
  }, [disciplines, forms, reports]);

  const getSelection = useCallback(
    (tab: TemplatesTabType) => {
      if (tab === "disciplines") return disciplines;
      if (tab === "forms") return forms;
      return reports;
    },
    [disciplines, forms, reports],
  );

  const countsByType = useMemo<Record<TemplatesTabType, number>>(
    () => ({
      disciplines: disciplines.count,
      forms: forms.count,
      reports: reports.count,
    }),
    [disciplines.count, forms.count, reports.count],
  );

  const value = useMemo<TemplateSelectionContextValue>(
    () => ({
      disciplines,
      forms,
      reports,
      selectionMode,
      pendingIntent,
      startBulkIntent,
      cancelBulkIntent,
      getSelection,
      countsByType,
    }),
    [
      disciplines,
      forms,
      reports,
      selectionMode,
      pendingIntent,
      startBulkIntent,
      cancelBulkIntent,
      getSelection,
      countsByType,
    ],
  );

  return (
    <TemplateSelectionContext.Provider value={value}>
      {children}
    </TemplateSelectionContext.Provider>
  );
};

TemplateSelectionProvider.displayName = "TemplateSelectionProvider";
