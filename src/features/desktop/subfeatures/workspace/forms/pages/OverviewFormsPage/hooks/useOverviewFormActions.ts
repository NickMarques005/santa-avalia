// useOverviewFormActions.ts
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import {
  getFormItemActions,
  handleFormItemAction,
} from "../../../../../../../form/constants/formItem.actions";
import { FormOverviewItem, isProjectFormItem } from "@/features/form/types/form.item.types";

interface UseOverviewFormActionsOptions {
  onRemoveItem: (id: string) => void;
  onArchiveItem: (id: string) => void;
}

export function useOverviewFormActions({
  onRemoveItem,
  onArchiveItem,
}: UseOverviewFormActionsOptions) {
  const navigate = useNavigate();

  const openItem = useCallback(
    (item: FormOverviewItem) => {
      if (isProjectFormItem(item)) {
        navigate(
          `${CompleteDesktopPaths.WORKSPACE_MY_FORMS}/evento/${item.eventId}/${item.id}`,
        );
        return;
      }
      navigate(`${CompleteDesktopPaths.WORKSPACE_MY_FORMS}/proprio/${item.id}`);
    },
    [navigate],
  );

  const editItem = useCallback(
    (item: FormOverviewItem) => {
      navigate(`${CompleteDesktopPaths.WORKSPACE_MY_FORMS}/editar/${item.id}`);
    },
    [navigate],
  );

  const duplicateItem = useCallback((item: FormOverviewItem) => {
    // TODO: chamada API — POST /forms/:id/duplicate
    console.log("duplicar formulário", item.id);
  }, []);

  const linkToProject = useCallback((item: FormOverviewItem) => {
    // TODO: abrir modal de vinculação a projeto/evento
    console.log("vincular a projeto", item.id);
  }, []);

  const selectAction = useCallback(
    (value: string, item: FormOverviewItem) => {
      handleFormItemAction(value, item, {
        onEdit: editItem,
        onDuplicate: duplicateItem,
        onLinkToProject: linkToProject,
        onArchive: (target) => onArchiveItem(target.id),
        onDelete: (target) => onRemoveItem(target.id),
      });
    },
    [editItem, duplicateItem, linkToProject, onArchiveItem, onRemoveItem],
  );

  return {
    openItem,
    editItem,
    duplicateItem,
    linkToProject,
    selectAction,
    getActionsFor: getFormItemActions,
  };
}
