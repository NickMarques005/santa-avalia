import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { LuArrowLeftRight } from "react-icons/lu";
import { useEvaluationTimer } from "@/app/contexts/local/evaluation-answering/EvaluationTimerContext";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import EvaluationDeadlineBadge from "./EvaluationDeadlineBadge";
import EventEvaluationStopwatch from "./EventEvaluationStopwatch";
import styles from "./EvaluationTimersSwitcher.module.scss";

type TimerKind = "stopwatch" | "deadline";

const STORAGE_KEY = "evaluation-header-timer-focus";
const LABEL: Record<TimerKind, string> = { stopwatch: "cronômetro da avaliação", deadline: "prazo da sessão" };

const readFocus = (): TimerKind => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "deadline" ? "deadline" : "stopwatch";
  } catch {
    return "stopwatch";
  }
};

// O destaque "afunda" para o canto e o pequeno "sobe" para o centro — parecem trocar de lugar.
const SPRING = { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } as const;
const PRIMARY: Variants = {
  hidden: { opacity: 0, scale: 0.55, x: 28, y: 14, filter: "blur(6px)" },
  shown: { opacity: 1, scale: 1, x: 0, y: 0, filter: "blur(0px)", transition: SPRING },
  gone: { opacity: 0, scale: 0.55, x: 28, y: 14, filter: "blur(6px)", transition: { duration: 0.18 } },
};
const SECONDARY: Variants = {
  hidden: { opacity: 0, scale: 1.35, x: -36, y: -14 },
  shown: { opacity: 1, scale: 1, x: 0, y: 0, transition: { ...SPRING, delay: 0.06 } },
  gone: { opacity: 0, scale: 1.35, x: -36, y: -14, transition: { duration: 0.16 } },
};
const FADE: Variants = { hidden: { opacity: 0 }, shown: { opacity: 1 }, gone: { opacity: 0 } };

interface EvaluationTimersSwitcherProps {
  bundle: EvaluationDetailBundle;
  compact?: boolean;
}

/**
 * Cabeçalho da tela de avaliar no EVENTO com "Tempo por avaliação" ligado: prazo da sessão × cronômetro no mesmo
 * lugar. O escolhido fica grande; o outro, pequeno no canto inferior direito — clicar nele troca (a escolha fica
 * lembrada neste navegador). Sem prazo para mostrar, só o cronômetro.
 */
const EvaluationTimersSwitcher: React.FC<EvaluationTimersSwitcherProps> = ({ bundle, compact = false }) => {
  const { timeRemainingLabel, isLate } = useEvaluationTimer();
  const reduceMotion = useReducedMotion() ?? false;
  const [focus, setFocus] = useState<TimerKind>(readFocus);
  const hasDeadline = isLate || !!timeRemainingLabel;

  if (!hasDeadline) return <EventEvaluationStopwatch bundle={bundle} compact={compact} />;

  const other: TimerKind = focus === "stopwatch" ? "deadline" : "stopwatch";
  const swap = () => {
    setFocus(other);
    try {
      window.localStorage.setItem(STORAGE_KEY, other);
    } catch {
      // Sem storage: a troca vale só nesta tela.
    }
  };
  const render = (kind: TimerKind, small: boolean) =>
    kind === "stopwatch" ? <EventEvaluationStopwatch bundle={bundle} compact={small || compact} /> : <EvaluationDeadlineBadge compact={small || compact} />;

  return (
    <div className={styles.switcher}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={focus}
          className={styles.primary}
          variants={reduceMotion ? FADE : PRIMARY}
          initial="hidden"
          animate="shown"
          exit="gone"
        >
          {render(focus, false)}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={other}
          className={styles.secondary}
          variants={reduceMotion ? FADE : SECONDARY}
          initial="hidden"
          animate="shown"
          exit="gone"
          role="button"
          tabIndex={0}
          onClick={swap}
          onKeyDown={(event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            swap();
          }}
          aria-label={`Mostrar o ${LABEL[other]} em destaque`}
          title={`Mostrar o ${LABEL[other]} em destaque`}
        >
          {/* Só visual: os controles do timer pequeno ficam inativos — clicar nele troca o destaque. */}
          <span className={styles.secondaryContent} inert>
            {render(other, true)}
          </span>
          <span className={styles.swapHint} aria-hidden="true">
            <LuArrowLeftRight size={9} />
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default EvaluationTimersSwitcher;
