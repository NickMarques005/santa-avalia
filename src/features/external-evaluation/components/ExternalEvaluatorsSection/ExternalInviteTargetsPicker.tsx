import React from "react";
import clsx from "clsx";
import {
  LuCheck,
  LuClipboardCheck,
  LuFolder,
  LuLayers,
  LuListChecks,
  LuMinus,
} from "react-icons/lu";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import type { ExternalInviteTargetOptions } from "../../services/externalInvites.api";
import styles from "./ExternalEvaluatorsSection.module.scss";

type CheckState = "on" | "off" | "mixed";
type TargetProject = ExternalInviteTargetOptions["projects"][number];

const pairKey = (projectId: string, formId: string) => `${projectId}:${formId}`;

interface ExternalInviteTargetsPickerProps {
  projects: TargetProject[];
  isLoading: boolean;
  allTargets: boolean;
  onAllTargetsChange: (value: boolean) => void;
  selected: Set<string>;
  onToggle: (keys: string[], checked: boolean) => void;
}

/** Caixa de seleção visual (o clique fica no botão/linha que a contém). */
const CheckBox: React.FC<{ state: CheckState }> = ({ state }) => (
  <span
    className={clsx(styles.checkBox, state !== "off" && styles.checkBoxOn)}
    aria-hidden="true"
  >
    {state === "on" && <LuCheck size={13} strokeWidth={3} />}
    {state === "mixed" && <LuMinus size={13} strokeWidth={3} />}
  </span>
);

const ScopeOption: React.FC<{
  active: boolean;
  icon: typeof LuLayers;
  title: string;
  description: string;
  onClick: () => void;
}> = ({ active, icon, title, description, onClick }) => (
  <button
    type="button"
    role="radio"
    aria-checked={active}
    className={clsx(styles.scopeOption, active && styles.scopeOptionActive)}
    onClick={onClick}
  >
    <IconTile icon={icon} size="sm" color={active ? "#e8392a" : undefined} />
    <span className={styles.scopeText}>
      <span className={styles.scopeTitle}>{title}</span>
      <span className={styles.scopeDescription}>{description}</span>
    </span>
  </button>
);

/**
 * Escopo do convite: todos os projetos, ou pares projeto × avaliação (formulário) escolhidos.
 * Marcar o projeto marca todas as avaliações dele; cada avaliação também pode ser marcada sozinha.
 */
const ExternalInviteTargetsPicker: React.FC<
  ExternalInviteTargetsPickerProps
> = ({
  projects,
  isLoading,
  allTargets,
  onAllTargetsChange,
  selected,
  onToggle,
}) => {
  const allKeys = projects.flatMap((project) =>
    project.forms.map((form) => pairKey(project.projectId, form.formId)),
  );
  const selectedProjects = projects.filter((project) =>
    project.forms.some((form) =>
      selected.has(pairKey(project.projectId, form.formId)),
    ),
  ).length;
  const everythingSelected =
    allKeys.length > 0 && allKeys.every((key) => selected.has(key));

  return (
    <div className={styles.targetsBlock}>
      <span className={styles.fieldLabel}>O que a pessoa pode avaliar</span>
      <div
        className={styles.scopeOptions}
        role="radiogroup"
        aria-label="O que a pessoa pode avaliar"
      >
        <ScopeOption
          active={allTargets}
          icon={LuLayers}
          title="Todos os projetos"
          description="Inclui projetos e avaliações adicionados depois."
          onClick={() => onAllTargetsChange(true)}
        />
        <ScopeOption
          active={!allTargets}
          icon={LuListChecks}
          title="Escolher avaliações"
          description="Só os projetos e avaliações marcados."
          onClick={() => onAllTargetsChange(false)}
        />
      </div>

      {!allTargets && (
        <>
          <div className={styles.targetsToolbar}>
            <span className={styles.targetsSummary}>
              {selected.size === 0
                ? "Nenhuma avaliação selecionada"
                : `${selected.size} avaliaç${selected.size === 1 ? "ão" : "ões"} em ${selectedProjects} projeto${selectedProjects === 1 ? "" : "s"}`}
            </span>
            {allKeys.length > 0 && (
              <button
                type="button"
                className={styles.linkButton}
                onClick={() => onToggle(allKeys, !everythingSelected)}
              >
                {everythingSelected ? "Limpar seleção" : "Selecionar tudo"}
              </button>
            )}
          </div>

          {isLoading && <p className={styles.meta}>Carregando projetos…</p>}
          {!isLoading && projects.length === 0 && (
            <p className={styles.meta}>
              Nenhum projeto com avaliação vinculada ainda.
            </p>
          )}

          <div className={styles.projectList}>
            {projects.map((project) => {
              const keys = project.forms.map((form) =>
                pairKey(project.projectId, form.formId),
              );
              const count = keys.filter((key) => selected.has(key)).length;
              const state: CheckState =
                count === 0 ? "off" : count === keys.length ? "on" : "mixed";
              return (
                <div
                  key={project.projectId}
                  className={clsx(
                    styles.projectCard,
                    state !== "off" && styles.projectCardActive,
                  )}
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={state === "mixed" ? "mixed" : state === "on"}
                    className={styles.projectHeader}
                    onClick={() => onToggle(keys, state !== "on")}
                  >
                    <IconTile icon={LuFolder} size="sm" color="#e8392a" />
                    <span className={styles.projectText}>
                      <span className={styles.kicker}>Projeto</span>
                      <span className={styles.projectName}>
                        {project.projectName}
                      </span>
                    </span>
                    <span className={styles.projectCount}>
                      {count}/{keys.length}
                    </span>
                    <CheckBox state={state} />
                  </button>

                  <div className={styles.formList}>
                    <span className={styles.kicker}>Avaliações</span>
                    {project.forms.map((form) => {
                      const key = pairKey(project.projectId, form.formId);
                      const checked = selected.has(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          className={clsx(
                            styles.formRow,
                            checked && styles.formRowActive,
                          )}
                          onClick={() => onToggle([key], !checked)}
                        >
                          <IconTile
                            icon={LuClipboardCheck}
                            size="xs"
                            color="#b5b9c1"
                          />
                          <span className={styles.formTitle}>
                            {form.formTitle}
                          </span>
                          <CheckBox state={checked ? "on" : "off"} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default ExternalInviteTargetsPicker;
