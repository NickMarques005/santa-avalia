import { CSSProperties, MouseEvent, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import styles from "./WorkflowSection.module.scss";
import { WorkflowSectionProps, WorkflowStep } from "./types";
import { WORKFLOW_STEPS } from "./constants/workflowSteps";
import { WORKFLOW_SCENES } from "./constants/workflowScenes";
import WorkflowIllustration from "./components/WorkflowIllustration";
import SectionTitle from "../SectionTitle";
import { useReveal } from "../../hooks/useReveal";

const WorkflowSection = ({ id, showcaseSectionId, formsSectionId, onOpenShowcaseTab }: WorkflowSectionProps) => {
  const reveal = useReveal();
  const frameRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(frameRef, { amount: 0.25 });
  const reduceMotion = useReducedMotion();
  // Todas as animações (feixe, numerais, divisórias) começam pausadas e rodam
  // juntas só com a faixa na tela, então seguem sincronizadas
  const isRunning = isVisible;

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, step: WorkflowStep) => {
    event.preventDefault();
    if (step.showcaseTab) onOpenShowcaseTab(step.showcaseTab);
    const targetId = step.showcaseTab ? showcaseSectionId : formsSectionId;
    document.getElementById(targetId)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section {...reveal} id={id} className={styles.section} aria-labelledby="workflow-title">
      <div className={styles.header}>
        <SectionTitle id="workflow-title" lead="Do primeiro projeto" highlight="ao relatório final." reveal="fill" />
        <p className={styles.subtitle}>
          Crie o evento, cadastre os projetos, monte o formulário e acompanhe as notas até o
          relatório, tudo no mesmo lugar.
        </p>
      </div>

      <div ref={frameRef} className={`${styles.frame} ${isRunning ? styles.running : ""}`}>
        <div className={styles.beamRing} aria-hidden>
          <span className={styles.beam} />
        </div>
        <div className={styles.beamHalo} aria-hidden>
          <div className={styles.haloRing}>
            <span className={styles.beam} />
          </div>
        </div>

        <ol className={styles.strip}>
          {WORKFLOW_STEPS.map((step, index) => {
            const isLast = index === WORKFLOW_STEPS.length - 1;
            const targetId = step.showcaseTab ? showcaseSectionId : formsSectionId;
            const Scene = WORKFLOW_SCENES[step.id];

            return (
              <li
                key={step.id}
                className={styles.column}
                style={{ "--step": index } as CSSProperties}
              >
                <div className={styles.columnBody}>
                  <span
                    className={`${styles.numeral} ${isLast ? styles.numeralAccent : ""}`}
                    data-numeral={step.numeral}
                    aria-hidden
                  >
                    {step.numeral}
                  </span>
                  <h3 className={styles.columnTitle}>{step.title}</h3>
                  <p className={styles.columnText}>{step.description}</p>
                  <a href={`#${targetId}`} className={styles.link} onClick={(event) => handleLink(event, step)}>
                    {step.linkLabel}
                    <LuArrowRight aria-hidden />
                  </a>
                </div>

                <div className={styles.slotArea}>
                  {/* A cena ocupa o recorte inteiro: o recuo do painel já vem nela */}
                  <div className={styles.illustrationHolder}>
                    <WorkflowIllustration>
                      <Scene />
                    </WorkflowIllustration>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default WorkflowSection;
