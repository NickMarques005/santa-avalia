import React, { useRef } from "react";
import clsx from "clsx";
import { FaRegFileAlt } from "react-icons/fa";
import { LuTriangleAlert } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { useHoverPopover } from "@/shared/hooks/ui/popover/useHoverPopover";
import { usePresentationOutlet } from "@/features/presentations/components/PresentationStructure/presentationOutlet";
import { formThemeIconStyle } from "@/features/presentations/helpers/formThemeTone";
import type { PresentationProjectForm } from "@/features/presentations/types/presentation.types";
import PresentationProjectFormPopover from "./components/PresentationProjectFormPopover";
import { resolveFormEvaluators } from "./helpers";
import styles from "./PresentationProjectFormItem.module.scss";

interface PresentationProjectFormItemProps {
  form: PresentationProjectForm;
  projectName: string;
  /** Em quantos projetos da apresentação esta cópia está (a cópia é compartilhada). */
  usageCount: number;
  canEditStructure: boolean;
  isUnlinking: boolean;
  isSyncing: boolean;
  onUnlink: () => void;
  /** Troca a cópia pela versão atual da biblioteca — vale para todos os projetos que a usam. */
  onSync: () => void;
  /** Abre "Quem avalia"; ausente = sem permissão. */
  onEditEvaluators?: () => void;
}

// Form vinculado ao projeto: chip na cor do tema; hover (ou toque) abre o card com a prévia, os detalhes e as ações.
const PresentationProjectFormItem: React.FC<PresentationProjectFormItemProps> = ({ form, ...popoverProps }) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { isOpen, close, triggerHandlers, contentHandlers } = useHoverPopover();
  const { presentation } = usePresentationOutlet();
  const evaluatorsView = resolveFormEvaluators(form, presentation);
  const { isFinished, evaluators } = evaluatorsView;

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={clsx(styles.chip, form.outdated && styles.chipOutdated, isOpen && styles.chipActive)}
        aria-expanded={isOpen}
        aria-label={`${form.title}${form.outdated ? " (desatualizado)" : ""} — ver detalhes`}
        {...triggerHandlers}
      >
        <span className={styles.chipIcon} style={formThemeIconStyle(form.themeColor)}>
          <FaRegFileAlt />
        </span>
        <span className={styles.chipTitle}>{form.title}</span>
        {form.outdated && <LuTriangleAlert className={styles.chipAlert} aria-hidden />}
        {evaluators.length === 0 ? (
          <span className={clsx(styles.chipOpen, isFinished && styles.chipNotEvaluated)}>
            {isFinished ? "Não avaliado" : "Aberto"}
          </span>
        ) : (
          <AvatarGroup
            members={evaluators.map((user) => ({ id: user.id, name: user.name, avatar: user.avatar ?? undefined }))}
            size={18}
            maxVisible={2}
            hasLabel={false}
          />
        )}
      </button>

      <PresentationProjectFormPopover
        {...popoverProps}
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        onMouseEnter={contentHandlers.onMouseEnter}
        onMouseLeave={contentHandlers.onMouseLeave}
        form={form}
        evaluatorsView={evaluatorsView}
      />
    </>
  );
};

export default PresentationProjectFormItem;
