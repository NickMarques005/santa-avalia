import React, { useEffect, useMemo, useState } from "react";
import { LuFolderPlus } from "react-icons/lu";
import { FaRegFolderOpen } from "react-icons/fa6";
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
  useLinkDisciplineProjects,
  LinkDisciplineProjectsTarget,
} from "@/features/events/subfeatures/edit/contexts/LinkDisciplineProjectsContext";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { useUpdateEventProject } from "@/features/projects/services/useUpdateEventProject.api";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import styles from "./LinkDisciplineProjectsFloatingPanel.module.scss";

const PAGE_SIZE = 10;

interface LinkDisciplineProjectsPanelBodyProps {
  eventId: string | null;
  discipline: LinkDisciplineProjectsTarget;
  onClose: () => void;
}

// Escolhe, entre os projetos atuais do evento, quais anexar a esta
// disciplina. Espelha LinkProjectDisciplinesFloatingPanel (lado Projeto),
// na direção inversa — mas não é um "toggle geral": projetos que já têm a
// disciplina aparecem travados (CheckboxRow disabled) com o hint "Já
// vinculado", já que desvincular é uma ação separada (Desvincular, na
// própria seção de Projetos vinculados). Sem endpoint dedicado de "anexar
// em lote" — cada projeto selecionado recebe um PATCH próprio com
// disciplineIds atualizado (UpdateProjectDto já aceita o array completo,
// ver progress/RDN-3C-projects-formassignment-backend-requests.md §4),
// disparados em paralelo via Promise.allSettled.
const LinkDisciplineProjectsPanelBody: React.FC<
  LinkDisciplineProjectsPanelBodyProps
> = ({ eventId, discipline, onClose }) => {
  const { success, error } = useRequestToast();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 350);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const projectsQuery = useListEventProjects({
    eventId,
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
  });
  const projects = useMemo(() => projectsQuery.data?.data ?? [], [projectsQuery.data]);
  const total = projectsQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const updateMutation = useUpdateEventProject();

  // Mapa (não Set de ids) porque a seleção precisa sobreviver à troca de
  // página/busca — guardamos o objeto do projeto no momento em que é
  // marcado, já que a página atual só tem os 10 itens visíveis.
  const [selectedProjects, setSelectedProjects] = useState<Map<string, EditProjectItem>>(
    () => new Map(),
  );

  useEffect(() => {
    setSelectedProjects(new Map());
  }, [discipline.id]);

  const toggle = (project: EditProjectItem) => {
    setSelectedProjects((prev) => {
      const next = new Map(prev);
      if (next.has(project.id)) next.delete(project.id);
      else next.set(project.id, project);
      return next;
    });
  };

  const handleSubmit = async () => {
    if (!eventId || selectedProjects.size === 0) return;

    const targets = Array.from(selectedProjects.values());
    const results = await Promise.allSettled(
      targets.map((project) =>
        updateMutation.mutateAsync({
          eventId,
          projectId: project.id,
          payload: {
            disciplineIds: Array.from(new Set([...(project.disciplineIds ?? []), discipline.id])),
          },
        }),
      ),
    );

    const failedCount = results.filter((r) => r.status === "rejected").length;
    if (failedCount === 0) {
      success(
        targets.length === 1
          ? `${targets[0].name} foi anexado a ${discipline.name}.`
          : `${targets.length} projetos foram anexados a ${discipline.name}.`,
        "Projetos vinculados com sucesso",
      );
      onClose();
    } else {
      error(`Não foi possível anexar ${failedCount} de ${targets.length} projeto(s).`);
    }
  };

  return (
    <>
      <FloatingPanelHeader
        title="Anexar a projetos"
        icon={LuFolderPlus}
        subtitle={`Escolha os projetos do evento vinculados a "${discipline.name}".`}
        onClose={onClose}
      />

      <FloatingPanelToolbar>
        <ResourceToolbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Buscar projetos..."
        />
      </FloatingPanelToolbar>

      <FloatingPanelContent>
        <CustomWrapper padding="1rem" variant="outlined">
          <BaseList
            items={projects}
            initialLoading={projectsQuery.isLoading}
            reloadLoading={projectsQuery.isFetching && !projectsQuery.isLoading}
            listClassName={styles.list}
            usePagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
            emptyComponent={
              <EmptyStateFallback
                title={
                  debouncedSearch
                    ? "Nenhum projeto encontrado"
                    : "Nenhum projeto cadastrado"
                }
                description={
                  debouncedSearch
                    ? `Não encontramos projetos para "${debouncedSearch}".`
                    : "Crie projetos no evento antes de vinculá-los a uma disciplina."
                }
              />
            }
            renderItem={(project) => {
              const alreadyLinked = (project.disciplineIds ?? []).includes(discipline.id);
              return (
                <CheckboxRow
                  id={`link-discipline-project-${project.id}`}
                  label={project.name}
                  hint={alreadyLinked ? "Já vinculado" : undefined}
                  checked={alreadyLinked || selectedProjects.has(project.id)}
                  onChange={() => toggle(project)}
                  disabled={alreadyLinked}
                  avatarUrl={project.avatarUrl}
                  avatarFallbackIcon={FaRegFolderOpen}
                />
              );
            }}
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
        <Button
          onClick={handleSubmit}
          loading={updateMutation.isPending}
          disabled={selectedProjects.size === 0}
        >
          Salvar
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

const LinkDisciplineProjectsFloatingPanel: React.FC = () => {
  const { isOpen, discipline, close } = useLinkDisciplineProjects();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={close}
      size="sm"
      overflow="hidden"
    >
      {discipline && (
        <LinkDisciplineProjectsPanelBody
          key={discipline.id}
          eventId={eventId}
          discipline={discipline}
          onClose={close}
        />
      )}
    </BaseFloatingPanel>
  );
};

export default LinkDisciplineProjectsFloatingPanel;
