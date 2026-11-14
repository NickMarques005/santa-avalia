import React from "react";
import clsx from "clsx";
import { LuArrowLeft, LuCheck, LuPencilLine, LuRefreshCw } from "react-icons/lu";
import styles from "./EvaluationStateNotice.module.scss";
import type { EvaluationStateNoticeProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { resourceStatusToneColors } from "@/shared/constants/component/resource-status-tone.config";
import {
  EVALUATION_JOURNEY,
  type EvaluationStateAction,
} from "@/features/evaluations/helpers/evaluationStateView";

const ACTION_LABELS: Record<EvaluationStateAction, string> = {
  evaluate: "Avaliar agora",
  continue: "Continuar avaliação",
  retry: "Tentar novamente",
  back: "Voltar para avaliações",
};

const EvaluationStateNotice: React.FC<EvaluationStateNoticeProps> = ({
  view,
  evaluationId,
  onRetry,
  layout = "inline",
}) => {
  const { navigateToMakeEvaluation } = useEvaluationNavigation();
  const colors = resourceStatusToneColors[view.tone];
  const actions = (view.actions ?? []).filter(
    (action) => (action !== "retry" || onRetry) && (!["evaluate", "continue"].includes(action) || evaluationId),
  );

  const renderAction = (action: EvaluationStateAction, index: number) => {
    const primary = index === 0;
    const variant = primary ? "filled" : "outline";
    const scheme = primary ? "primary" : "neutral";

    if (action === "back") {
      return (
        <ButtonLink key={action} to={CompleteEvaluationsPaths.ROOT} variant={variant} scheme={scheme} leftIcon={LuArrowLeft}>
          {ACTION_LABELS[action]}
        </ButtonLink>
      );
    }
    return (
      <Button
        key={action}
        variant={variant}
        scheme={scheme}
        leftIcon={action === "retry" ? LuRefreshCw : LuPencilLine}
        onClick={action === "retry" ? onRetry : () => evaluationId && navigateToMakeEvaluation(evaluationId)}
      >
        {ACTION_LABELS[action]}
      </Button>
    );
  };

  return (
    <div className={clsx(styles.wrapper, layout === "page" && styles.page)}>
      <section className={styles.notice} role="status" aria-live="polite">
        {view.fallbackIllustration ? (
          <img className={styles.illustration} src={view.fallbackIllustration} alt="" aria-hidden="true" />
        ) : (
          // Cor do tema da avaliação (definida na página); sem tema, o tom do estado.
          <IconTile
            icon={view.icon}
            size="lg"
            color={`var(--evaluation-theme-color, ${colors.text})`}
            className={styles.iconTile}
          />
        )}

        <h2 className={styles.title}>{view.title}</h2>
        <p className={styles.description}>{view.description}</p>

        {view.journeyStep !== undefined && (
          <ol className={styles.journey} aria-label="Etapas da avaliação">
            {EVALUATION_JOURNEY.map((label, index) => {
              const state = index < view.journeyStep! ? "done" : index === view.journeyStep ? "current" : "pending";
              return (
                <li
                  key={label}
                  className={clsx(styles.step, styles[state])}
                  aria-current={state === "current" ? "step" : undefined}
                  style={state === "current" ? ({ "--step-color": colors.text, "--step-bg": colors.bg } as React.CSSProperties) : undefined}
                >
                  <span className={styles.stepMarker}>{state === "done" ? <LuCheck size={14} /> : index + 1}</span>
                  <span className={styles.stepLabel}>{label}</span>
                </li>
              );
            })}
          </ol>
        )}

        {view.details && (
          <dl className={styles.details}>
            {view.details.map(({ label, value }) => (
              <div key={label} className={styles.detail}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {actions.length > 0 && <div className={styles.actions}>{actions.map(renderAction)}</div>}
      </section>
    </div>
  );
};

export default EvaluationStateNotice;
