import { CSSProperties, lazy, Suspense } from "react";
import { LuCheck } from "react-icons/lu";
import styles from "./GoogleFormsSection.module.scss";
import { GoogleFormsSectionProps } from "./types";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import TrailLink from "@/shared/components/controls/toggle/link/TrailLink/TrailLink";
import SectionTitle from "../SectionTitle";
import WavyLines from "../WavyLines";
import { useReveal } from "../../hooks/useReveal";

// Pesada (GSAP + MotionPath): carrega à parte
const GoogleFormsIllustration = lazy(() => import("./components/GoogleFormsIllustration"));

const CHECKLIST = [
  "Importação de vários formulários",
  "Exportação para trabalhar com Google Forms",
  "Estrutura e questões preservadas",
];

const GoogleFormsSection = ({ id, illustrationConfig, paused }: GoogleFormsSectionProps) => {
  const reveal = useReveal();

  return (
    <section {...reveal} id={id} className={styles.section} aria-labelledby="google-forms-title">
      <span className={styles.backdrop} aria-hidden>
        <WavyLines className={styles.linesTop} opacity={0.36} />
        <WavyLines className={styles.linesBottom} opacity={0.4} />
      </span>

      <div className={styles.textCol}>
        <SectionTitle id="google-forms-title" lead="Já usa Google Forms?" highlight="Traga o que você tem." reveal="convert" />
        <p className={styles.subtitle}>
          Importe seus formulários mantendo estrutura e questões, e adicione critérios, pesos e
          rubricas que o Google Forms não oferece.
        </p>

        <ul className={styles.checklist}>
          {CHECKLIST.map((text, index) => (
            <li key={text} className={styles.checkItem} style={{ "--i": index } as CSSProperties}>
              <span className={styles.check} aria-hidden>
                <LuCheck />
              </span>
              {text}
            </li>
          ))}
        </ul>

        <TrailLink href={CompleteDocumentationPaths.FORM_BUILDER_GOOGLE} fontSize="1rem">
          Saiba mais sobre formulários
        </TrailLink>
      </div>

      <div className={styles.illustrationCol}>
        <Suspense fallback={<div className={styles.illustrationFallback} />}>
          <GoogleFormsIllustration config={illustrationConfig} paused={paused} />
        </Suspense>
      </div>
    </section>
  );
};

export default GoogleFormsSection;
