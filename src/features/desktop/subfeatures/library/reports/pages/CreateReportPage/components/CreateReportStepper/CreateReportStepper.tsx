import React from "react";
import clsx from "clsx";
import { LuCheck, LuFileText } from "react-icons/lu";
import styles from "./CreateReportStepper.module.scss";

export type StepperStepState = "done" | "current" | "pending";

export interface StepperStep {
  id: string;
  label: string;
  subtitle?: string;
  optional?: boolean;
  state: StepperStepState;
}

interface CreateReportStepperProps {
  steps: StepperStep[];
  summary: Array<{ label: string; value: string }>;
  onSelect: (id: string) => void;
}

// Trilha lateral dos passos (0–5) com o resumo da configuração. Clicar num passo
// rola até o cartão dele.
const CreateReportStepper: React.FC<CreateReportStepperProps> = ({ steps, summary, onSelect }) => (
  <nav className={styles.stepper} aria-label="Passos do relatório">
    <ol className={styles.steps}>
      {steps.map((step, index) => (
        <li key={step.id} className={clsx(styles.step, styles[step.state])}>
          <button
            type="button"
            className={styles.stepButton}
            onClick={() => onSelect(step.id)}
            aria-current={step.state === "current" ? "step" : undefined}
          >
            <span className={styles.marker}>
              {step.state === "done" ? <LuCheck size={14} strokeWidth={3} /> : index}
            </span>
            <span className={styles.text}>
              <span className={styles.label}>
                {step.label}
                {step.optional && <span className={styles.tag}>opcional</span>}
              </span>
              {step.subtitle && <span className={styles.subtitle}>{step.subtitle}</span>}
            </span>
          </button>
        </li>
      ))}
    </ol>

    <div className={styles.summary}>
      <span className={styles.summaryTitle}>
        <LuFileText size={15} /> Resumo
      </span>
      <dl className={styles.summaryList}>
        {summary.map((item) => (
          <div key={item.label} className={styles.summaryRow}>
            <dt>{item.label}</dt>
            <dd title={item.value}>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </nav>
);

export default CreateReportStepper;
