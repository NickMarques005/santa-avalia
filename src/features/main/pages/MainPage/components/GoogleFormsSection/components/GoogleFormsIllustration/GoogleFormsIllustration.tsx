import { CSSProperties, createRef, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { LuCheck } from "react-icons/lu";
import fibersSrc from "@/assets/landing/google-forms-fibers.webp";
import styles from "./GoogleFormsIllustration.module.scss";
import { GoogleFormsIllustrationProps, PlacedItem } from "./types";
import { ILLUSTRATION_CONFIG } from "./constants/illustrationConfig";
import { useIllustrationTimeline } from "./hooks/useIllustrationTimeline";
import { GooglePanel, SantaPanel } from "./IllustrationPanels";

const STEPS = ["Importe", "Revise", "Adicione notas e pesos"];
const RADIO_OPTIONS = ["Opção A", "Opção B", "Opção C"];

const tilt = ({ rotateX, rotateY, rotateZ }: PlacedItem) =>
  `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;

// Posiciona pelo centro, em % do container, com a inclinação em perspectiva
const place = (item: PlacedItem): CSSProperties => ({
  left: `${item.x}%`,
  top: `${item.y}%`,
  width: `${item.w}%`,
  transform: `translate(-50%, -50%) ${tilt(item)}`,
});

// Grupo card + badge: posicionado pelo centro do card. A perspectiva fica no grupo,
// com a origem apontada para o centro da cena (cqi = 1% da largura da cena), para o
// card inclinar como se a perspectiva estivesse na cena
const placeGroup = ({ x, y, w }: PlacedItem, perspective: number, aspect: number): CSSProperties => ({
  left: `${x}%`,
  top: `${y}%`,
  width: `${w}%`,
  perspective: `${perspective}px`,
  perspectiveOrigin: `calc(50% + ${50 - x}cqi) calc(50% + ${(50 - y) / aspect}cqi)`,
});

// Largura em que o arcLift foi medido
const REFERENCE_WIDTH = 765;

const useRefs = <T,>(count: number) =>
  useMemo(() => Array.from({ length: count }, () => createRef<T>()), [count]);

const GoogleFormsIllustration = ({ config = ILLUSTRATION_CONFIG, paused = false }: GoogleFormsIllustrationProps) => {
  const { layout } = config;

  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const weightBadgeRef = useRef<HTMLDivElement>(null);
  const googleBadgeRef = useRef<HTMLDivElement>(null);
  const santaBadgeRef = useRef<HTMLDivElement>(null);
  const googlePanelRef = useRef<HTMLDivElement>(null);
  const finalGradeRef = useRef<HTMLElement>(null);
  const google = {
    questions: useRefs<HTMLDivElement>(3),
    slots: useRefs<HTMLSpanElement>(3),
    contents: useRefs<HTMLDivElement>(3),
  };
  const santa = {
    questions: useRefs<HTMLDivElement>(3),
    slots: useRefs<HTMLSpanElement>(3),
    contents: useRefs<HTMLDivElement>(3),
    landings: useRefs<HTMLSpanElement>(3),
  };
  const jumpers = useRefs<HTMLDivElement>(3);

  // Tamanho da cena: viewBox do SVG e recálculo das âncoras no resize
  const [size, setSize] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const observer = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    });
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  const isVisible = useInView(rootRef, { amount: 0.2 });

  useIllustrationTimeline({
    refs: {
      root: rootRef,
      scene: sceneRef,
      google,
      santa,
      googlePanel: googlePanelRef,
      finalGrade: finalGradeRef,
      weightBadge: weightBadgeRef,
      jumpers,
      googleBadge: googleBadgeRef,
      santaBadge: santaBadgeRef,
    },
    size,
    arcLift: config.arcLift * Math.min(1, size.w / REFERENCE_WIDTH),
    jumperRotation: layout.jumper.rotateZ,
    isVisible,
    paused,
  });

  const { fibers, googlePanel, santaPanel } = layout;
  const jumperStyle = { width: `${layout.jumper.w}%` };

  // Empilhamento, de trás para frente: fibras, cards com seus badges, cards que viajam
  // (partem das 3 questões do Google Forms), selo de pesos

  return (
    <div
      ref={rootRef}
      className={styles.illustration}
      style={{ "--fx-font": `${layout.fontScale}cqi`, "--badge-size": `${layout.badgeSize}cqi` } as CSSProperties}
    >
      <div
        ref={sceneRef}
        className={styles.scene}
        role="img"
        aria-label="Formulário do Google Forms sendo importado para o Santa Avalia, que adiciona peso, critério e nota final"
        style={{ aspectRatio: layout.aspect }}
      >
        <div className={styles.sceneInner} style={{ perspective: `${config.perspective}px` }} aria-hidden>
          <img
            className={styles.fibers}
            src={fibersSrc}
            alt=""
            loading="lazy"
            decoding="async"
            style={{
              left: `${fibers.left}%`,
              top: `${fibers.top}%`,
              width: `${fibers.width}%`,
              height: `${fibers.height}%`,
            }}
          />

          <GooglePanel
            groupStyle={placeGroup(googlePanel, config.perspective, layout.aspect)}
            panelStyle={{ transform: tilt(googlePanel) }}
            badge={googleBadgeRef}
            panel={googlePanelRef}
            {...google}
          />
          <SantaPanel
            groupStyle={placeGroup(santaPanel, config.perspective, layout.aspect)}
            panelStyle={{ transform: tilt(santaPanel) }}
            badge={santaBadgeRef}
            grade={finalGradeRef}
            {...santa}
          />

          <div ref={jumpers[0]} className={styles.floatCard} style={jumperStyle}>
            <span className={styles.floatCardTitle}>Múltipla escolha</span>
            {RADIO_OPTIONS.map((option, index) => (
              <span key={option} className={styles.floatOption}>
                <span className={`${styles.radio} ${index === 0 ? styles.radioChecked : ""}`} />
                {option}
              </span>
            ))}
          </div>
          <div ref={jumpers[1]} className={styles.floatCard} style={jumperStyle}>
            <span className={styles.floatCardTitle}>Escala 1 a 5</span>
            <span className={styles.floatScale}>
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={styles.radio} />
              ))}
            </span>
          </div>
          <div ref={jumpers[2]} className={styles.floatCard} style={jumperStyle}>
            <span className={styles.floatCardTitle}>Resposta curta</span>
            <span className={styles.floatInput} />
          </div>

          <div ref={weightBadgeRef} className={styles.weightBadge} style={place(layout.weightBadge)}>
            Pesos
            <LuCheck />
          </div>
        </div>
      </div>

      <ol className={styles.steps}>
        {STEPS.map((step, index) => (
          <li key={step} className={styles.step} data-step>
            <span className={styles.stepNumber} aria-hidden>
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default GoogleFormsIllustration;
