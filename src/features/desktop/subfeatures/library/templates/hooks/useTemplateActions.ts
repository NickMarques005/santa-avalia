import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ManageTemplatesOption } from "@/features/templates/constants/manageTemplatesDropdown.options";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";
import { BaseTemplateItem } from "@/features/templates/types/template-base.types";
import { useTemplateSelection } from "@/features/templates/contexts/TemplateSelectionContext";
import { useListRecentTemplates } from "@/features/templates/services/useListRecentTemplates.api";
import { mapRecentTemplateToBaseItem } from "@/features/templates/helpers/mapRecentTemplateToBaseItem.helper";
import { useGetFormTemplateById } from "@/features/templates/services/form";
import { useGetTemplateDisciplineById } from "@/features/templates/services/discipline";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { buildUseReportTemplatePath } from "@/features/templates/hooks/useReportTemplateActions";

// Não recebe mais `currentTab` — o tipo de recurso a criar agora vem do
// CreateTemplateTypePopover (escolha explícita do usuário), não da aba
// atualmente selecionada na biblioteca.
export function useTemplateActions() {
  const navigate = useNavigate();
  const { startBulkIntent } = useTemplateSelection();

  const [isCreateFormTemplateOpen, setIsCreateFormTemplateOpen] = useState(false);
  const [isCreateDisciplineTemplateOpen, setIsCreateDisciplineTemplateOpen] = useState(false);
  const [isCreateReportTemplateOpen, setIsCreateReportTemplateOpen] = useState(false);

  const onCreateTemplateType = useCallback(
    (type: TemplatesTabType) => {
      if (type === "forms") {
        setIsCreateFormTemplateOpen(true);
        return;
      }
      if (type === "disciplines") {
        setIsCreateDisciplineTemplateOpen(true);
        return;
      }
      setIsCreateReportTemplateOpen(true);
    },
    [],
  );

  const closeCreateFormTemplate = useCallback(() => {
    setIsCreateFormTemplateOpen(false);
  }, []);

  const closeCreateDisciplineTemplate = useCallback(() => {
    setIsCreateDisciplineTemplateOpen(false);
  }, []);

  const closeCreateReportTemplate = useCallback(() => {
    setIsCreateReportTemplateOpen(false);
  }, []);

  const onManageAction = useCallback(
    (value: ManageTemplatesOption) => {
      startBulkIntent(value);
    },
    [startBulkIntent],
  );

  const recentTemplatesQuery = useListRecentTemplates(25);
  const recentTemplates = useMemo<BaseTemplateItem[]>(
    () => (recentTemplatesQuery.data ?? []).map(mapRecentTemplateToBaseItem),
    [recentTemplatesQuery.data],
  );

  // "Ver detalhes" do card: form já tem rota própria (F7), navega direto; template de relatório abre a
  // geração com ele aplicado.
  // Discipline não tem rota — abre o mesmo DisciplineTemplateDetailsSidebar
  // de DisciplineTemplatesPage, mas precisa da entidade completa (o preview
  // do slider não carrega o bastante), buscada sob demanda pelo id.
  const [disciplineViewId, setDisciplineViewId] = useState<string | null>(null);
  const disciplineViewQuery = useGetTemplateDisciplineById(disciplineViewId ?? undefined, !!disciplineViewId);

  const onOpenRecentTemplate = useCallback(
    (item: BaseTemplateItem) => {
      if (item.type === "form") {
        navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios/${item.data.id}`);
        return;
      }
      if (item.type === "report") {
        navigate(buildUseReportTemplatePath(item.data.id));
        return;
      }
      setDisciplineViewId(item.data.id);
    },
    [navigate],
  );
  const closeDisciplineView = useCallback(() => setDisciplineViewId(null), []);

  // "Usar em um evento" do ActionDropdown do card — mesma limitação:
  // AddFormTemplateToEventsFloatingPanel/AddTemplateToEventsFloatingPanel só
  // aceitam a entidade completa, então busca sob demanda pelo id antes de
  // abrir o painel (fica null, painel não abre, até a busca resolver).
  const [useInEventTarget, setUseInEventTarget] = useState<BaseTemplateItem | null>(null);
  const formUseInEventQuery = useGetFormTemplateById(
    useInEventTarget?.type === "form" ? useInEventTarget.data.id : undefined,
    useInEventTarget?.type === "form",
  );
  const disciplineUseInEventQuery = useGetTemplateDisciplineById(
    useInEventTarget?.type === "discipline" ? useInEventTarget.data.id : undefined,
    useInEventTarget?.type === "discipline",
  );

  const onUseRecentTemplateInEvent = useCallback(
    (item: BaseTemplateItem) => {
      // Template de relatório não tem painel "adicionar ao evento": o evento é escolhido na própria geração.
      if (item.type === "report") {
        navigate(buildUseReportTemplatePath(item.data.id));
        return;
      }
      setUseInEventTarget(item);
    },
    [navigate],
  );
  const closeUseInEvent = useCallback(() => setUseInEventTarget(null), []);

  return {
    onCreateTemplateType,
    isCreateFormTemplateOpen,
    closeCreateFormTemplate,
    isCreateDisciplineTemplateOpen,
    closeCreateDisciplineTemplate,
    isCreateReportTemplateOpen,
    closeCreateReportTemplate,
    onManageAction,
    recentTemplates,
    isLoadingRecentTemplates: recentTemplatesQuery.isLoading,
    onOpenRecentTemplate,
    isDisciplineViewOpen: !!disciplineViewId,
    disciplineViewTemplate: disciplineViewQuery.data ?? null,
    closeDisciplineView,
    onUseRecentTemplateInEvent,
    addFormTemplateTarget: useInEventTarget?.type === "form" ? (formUseInEventQuery.data ?? null) : null,
    addDisciplineTemplateTarget:
      useInEventTarget?.type === "discipline" ? (disciplineUseInEventQuery.data ?? null) : null,
    closeUseInEvent,
  } as const;
}
