import React, { useState } from "react";
import { LuFolderPlus } from "react-icons/lu";
import { TbFolderOpen } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import type { PresentationDisciplineProjectsPanelBodyProps } from "./types";
import styles from "./PresentationDisciplineProjectsPanelBody.module.scss";

// Marca de uma vez quais projetos da apresentação têm a disciplina; já vem com os vínculos atuais marcados,
// então salvar também desvincula o que for desmarcado.
const PresentationDisciplineProjectsPanelBody: React.FC<PresentationDisciplineProjectsPanelBodyProps> = ({
  discipline,
  projects,
  isSaving,
  onSave,
  onClose,
}) => {
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(projects.filter((p) => p.disciplineIds?.includes(discipline.id)).map((p) => p.id)),
  );

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const save = async () => {
    if (await onSave(discipline, [...selected])) onClose();
  };

  return (
    <>
      <FloatingPanelHeader
        title="Vincular projetos"
        icon={LuFolderPlus}
        subtitle={`Escolha os projetos da apresentação que pertencem a "${discipline.name}".`}
        onClose={onClose}
      />
      <FloatingPanelContent>
        <CustomWrapper padding="1rem" variant="outlined" fullHeight={false}>
          {projects.length ? (
            <div className={styles.list}>
              {projects.map((project) => (
                <CheckboxRow
                  key={project.id}
                  id={`discipline-project-${project.id}`}
                  label={project.name}
                  checked={selected.has(project.id)}
                  onChange={() => toggle(project.id)}
                  avatarUrl={project.image?.url ?? undefined}
                  avatarFallbackIcon={TbFolderOpen}
                />
              ))}
            </div>
          ) : (
            <EmptyStateFallback
              title="Nenhum projeto ainda"
              description="Crie projetos na apresentação antes de vinculá-los a uma disciplina."
              size="small"
              variant="minimal"
            />
          )}
        </CustomWrapper>
      </FloatingPanelContent>
      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={save} loading={isSaving} disabled={!projects.length}>
          Salvar
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

export default PresentationDisciplineProjectsPanelBody;
