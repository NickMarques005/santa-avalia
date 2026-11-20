import React, { useMemo } from "react";
import { LuFolder } from "react-icons/lu";
import PillSelectGroup from "@/shared/components/controls/toggle/group/PillSelectGroup";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import type { PresentationProject } from "@/features/presentations/types/presentation.types";
import { isProjectLinkedTo } from "../../helpers";
import styles from "./ProjectTargetPicker.module.scss";
import { formatCount } from "@/shared/utils/string/pluralize";

export type ProjectTargetMode = "all" | "specific";

interface ProjectTargetPickerProps {
  projects: PresentationProject[];
  /** Form da biblioteca escolhido — quem já tem a cópia dele aparece marcado e travado. */
  formId: string;
  mode: ProjectTargetMode;
  onModeChange: (mode: ProjectTargetMode) => void;
  selectedIds: Set<string>;
  onSelectedChange: (ids: Set<string>) => void;
}

const normalize = (text: string) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

// Para quais projetos o form vai: todos, ou uma seleção com busca e atalhos (sem formulário / visíveis / limpar).
const ProjectTargetPicker: React.FC<ProjectTargetPickerProps> = ({
  projects,
  formId,
  mode,
  onModeChange,
  selectedIds,
  onSelectedChange,
}) => {
  const { search, onSearchChange } = useSearchInput({ debounceMs: 0 });

  const linkedCount = useMemo(() => projects.filter((p) => isProjectLinkedTo(p, formId)).length, [projects, formId]);
  const withoutForm = useMemo(() => projects.filter((p) => !p.forms?.length), [projects]);
  const visible = useMemo(() => {
    const query = normalize(search);
    return query ? projects.filter((p) => normalize(p.name).includes(query)) : projects;
  }, [projects, search]);

  const addAll = (list: PresentationProject[]) => {
    const next = new Set(selectedIds);
    for (const p of list) if (!isProjectLinkedTo(p, formId)) next.add(p.id);
    onSelectedChange(next);
  };

  const toggle = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) next.add(id);
    else next.delete(id);
    onSelectedChange(next);
  };

  return (
    <div className={styles.picker}>
      <PillSelectGroup<ProjectTargetMode>
        options={[
          { value: "all", label: `Todos os projetos (${projects.length})` },
          { value: "specific", label: "Escolher projetos" },
        ]}
        value={mode}
        onChange={onModeChange}
        size="sm"
      />

      {mode === "all" ? (
        <p className={styles.hint}>
          {linkedCount > 0
            ? `${formatCount(linkedCount, "projeto já tem", "projetos já têm")} este formulário e ${linkedCount === 1 ? "fica" : "ficam"} como está.`
            : `O formulário vai para ${formatCount(projects.length, "projeto", "os projetos")} da apresentação.`}
        </p>
      ) : (
        <>
          <SearchDynamicInputField
            value={search}
            onChange={onSearchChange}
            placeholder="Buscar projetos..."
            inputSize="sm"
            variant="filled"
          />
          <div className={styles.quickActions}>
            <span className={styles.count}>{formatCount(selectedIds.size, "selecionado", "selecionados")}</span>
            {withoutForm.length > 0 && (
              <Button size="sm" variant="ghost" scheme="neutral" onClick={() => addAll(withoutForm)}>
                Sem formulário ({withoutForm.length})
              </Button>
            )}
            <Button size="sm" variant="ghost" scheme="neutral" onClick={() => addAll(visible)}>
              {search ? "Selecionar resultados" : "Selecionar todos"}
            </Button>
            {selectedIds.size > 0 && (
              <Button size="sm" variant="ghost" scheme="neutral" onClick={() => onSelectedChange(new Set())}>
                Limpar
              </Button>
            )}
          </div>
          {visible.length === 0 ? (
            <p className={styles.hint}>Nenhum projeto encontrado.</p>
          ) : (
            <div className={styles.list}>
              {visible.map((project) => {
                const linked = isProjectLinkedTo(project, formId);
                const formCount = project.forms?.length ?? 0;
                return (
                  <CheckboxRow
                    key={project.id}
                    id={`link-form-target-${project.id}`}
                    label={project.name}
                    hint={
                      linked
                        ? "Já vinculado"
                        : formCount === 0
                          ? "Sem formulário"
                          : formatCount(formCount, "formulário", "formulários")
                    }
                    checked={linked || selectedIds.has(project.id)}
                    disabled={linked}
                    onChange={(checked) => toggle(project.id, checked)}
                    avatarUrl={project.image?.url}
                    avatarFallbackIcon={LuFolder}
                  />
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProjectTargetPicker;
