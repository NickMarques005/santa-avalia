import React from "react";
import clsx from "clsx";
import { LuCheck } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import images from "@/shared/utils/ui/images/images";
import PresentationGeneralPanel from "../PresentationGeneralPanel";
import { LEVEL_LABEL, STEP_ACTION } from "./constants";
import type { PresentationGeneralSetupSectionProps } from "./types";
import styles from "./PresentationGeneralSetupSection.module.scss";

// Checklist do rascunho: progresso + etapas (obrigatórias, recomendadas, opcionais), cada uma com seu atalho.
const PresentationGeneralSetupSection: React.FC<PresentationGeneralSetupSectionProps> = ({
  steps,
  doneCount,
  canManage,
  hasProjects,
  onRunStep,
}) => (
  <PresentationGeneralPanel className={styles.setup}>
    <div className={styles.content}>
      <header className={styles.header}>
        <h2 className={styles.title}>Prepare sua apresentação</h2>
        <p className={styles.description}>
          {canManage
            ? "Complete as etapas abaixo para iniciar. Você pode voltar aqui a qualquer momento."
            : "Quem gerencia está montando a apresentação. As avaliações aparecem aqui depois de iniciar."}
        </p>
      </header>

      <div className={styles.progress}>
        <div className={styles.progressTrack}>
          <span className={styles.progressFill} style={{ width: `${(doneCount / steps.length) * 100}%` }} />
        </div>
        <span className={styles.progressLabel}>
          {doneCount} de {steps.length} etapas
        </span>
      </div>

      <ol className={styles.steps}>
        {steps.map((step) => (
          <li key={step.id} className={clsx(styles.step, step.done && styles.stepDone)}>
            <span className={clsx(styles.stepMark, step.level === "required" && !step.done && styles.stepMarkRequired)}>
              {step.done && <LuCheck />}
            </span>
            <div className={styles.stepText}>
              <span className={styles.stepTitle}>
                {step.label}
                <span className={clsx(styles.levelBadge, styles[`level-${step.level}`])}>{LEVEL_LABEL[step.level]}</span>
              </span>
              <span className={styles.stepDescription}>{step.description}</span>
            </div>
            {canManage && (
              <Button
                size="sm"
                variant="outline"
                scheme="neutral"
                radius="pill"
                disabled={step.id === "forms" && !hasProjects}
                onClick={() => onRunStep(step.id)}
              >
                {step.done ? (step.id === "period" ? "Alterar" : "Gerenciar") : STEP_ACTION[step.id]}
              </Button>
            )}
          </li>
        ))}
      </ol>
    </div>

    <div className={styles.art} aria-hidden="true">
      <div className={styles.artFrame}>
        <img
          src={images.presentation_images.preparing_presentation_section_illustration}
          alt=""
          draggable={false}
        />
      </div>
    </div>
  </PresentationGeneralPanel>
);

export default PresentationGeneralSetupSection;
