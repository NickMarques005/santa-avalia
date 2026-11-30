import React, { useEffect, useMemo, useState } from "react";
import { LuBookOpen } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelToolbar from "@/shared/components/overlay/floating-panel/FloatingPanelToolbar";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseList from "@/shared/components/display/list/BaseList";
import ResourceToolbar from "@/shared/components/composition/toolbar/ResourceToolbar";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import {
  useLinkProjectDisciplines,
  LinkProjectDisciplinesTarget,
} from "@/features/events/subfeatures/edit/contexts/LinkProjectDisciplinesContext";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import { useUpdateEventProject } from "@/features/projects/services/useUpdateEventProject.api";
import styles from "./LinkProjectDisciplinesFloatingPanel.module.scss";

const PAGE_SIZE = 10;

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

interface LinkProjectDisciplinesPanelBodyProps {
  eventId: string | null;
  project: LinkProjectDisciplinesTarget;
  onClose: () => void;
}

const LinkProjectDisciplinesPanelBody: React.FC<
  LinkProjectDisciplinesPanelBodyProps
> = ({ eventId, project, onClose }) => {
  const { success, error } = useRequestToast();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 350);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const disciplinesQuery = useListEventDisciplines({
    eventId,
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
  });
  const disciplines = useMemo(
    () => disciplinesQuery.data?.data ?? [],
    [disciplinesQuery.data],
  );
  const total = disciplinesQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const updateMutation = useUpdateEventProject();

  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(project.disciplineIds ?? []),
  );

  useEffect(() => {
    setSelectedIds(new Set(project.disciplineIds ?? []));
  }, [project.id, project.disciplineIds]);

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSubmit = async () => {
    if (!eventId) return;
    try {
      await updateMutation.mutateAsync({
        eventId,
        projectId: project.id,
        payload: { disciplineIds: Array.from(selectedIds) },
      });
      success(`As disciplinas de ${project.name} foram atualizadas.`, "Disciplinas vinculadas com sucesso");
      onClose();
    } catch (e) {
      error(
        extractErrorMessage(
          e,
          "Não foi possível atualizar as disciplinas do projeto.",
        ),
      );
    }
  };

  return (
    <>
      <FloatingPanelHeader
        title="Anexar disciplinas"
        icon={LuBookOpen}
        subtitle={`Escolha as disciplinas vinculadas a "${project.name}".`}
        onClose={onClose}
      />

      <FloatingPanelToolbar>
        <ResourceToolbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Buscar disciplinas..."
        />
      </FloatingPanelToolbar>

      <FloatingPanelContent>
        <CustomWrapper padding="1rem" variant="outlined">
          <BaseList
            items={disciplines}
            initialLoading={disciplinesQuery.isLoading}
            reloadLoading={disciplinesQuery.isFetching && !disciplinesQuery.isLoading}
            listClassName={styles.list}
            usePagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
            emptyComponent={
              <EmptyStateFallback
                title={
                  debouncedSearch
                    ? "Nenhuma disciplina encontrada"
                    : "Nenhuma disciplina cadastrada"
                }
                description={
                  debouncedSearch
                    ? `Não encontramos disciplinas para "${debouncedSearch}".`
                    : "Crie disciplinas no evento antes de vinculá-las a um projeto."
                }
              />
            }
            renderItem={(discipline) => (
              <CheckboxRow
                id={`link-project-discipline-${discipline.id}`}
                label={discipline.name}
                checked={selectedIds.has(discipline.id)}
                onChange={() => toggle(discipline.id)}
                avatarUrl={discipline.avatarUrl}
                avatarFallbackIcon={LuBookOpen}
              />
            )}
          />
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={onClose}
        >
          Cancelar
        </Button>
        <Button onClick={handleSubmit} loading={updateMutation.isPending}>
          Salvar
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

const LinkProjectDisciplinesFloatingPanel: React.FC = () => {
  const { isOpen, project, close } = useLinkProjectDisciplines();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={close}
      size="sm"
      overflow="hidden"
    >
      {project && (
        <LinkProjectDisciplinesPanelBody
          key={project.id}
          eventId={eventId}
          project={project}
          onClose={close}
        />
      )}
    </BaseFloatingPanel>
  );
};

export default LinkProjectDisciplinesFloatingPanel;
