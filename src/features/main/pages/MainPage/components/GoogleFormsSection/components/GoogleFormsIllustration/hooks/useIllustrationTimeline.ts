import { RefObject, useEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

type ElementRef<T extends Element = HTMLElement> = RefObject<T | null>;

interface Point {
  x: number;
  y: number;
}

interface QuestionRefs {
  questions: ElementRef<HTMLDivElement>[];
  slots: ElementRef<HTMLSpanElement>[];
  contents: ElementRef<HTMLDivElement>[];
}

export interface IllustrationTimelineRefs {
  // Escopo do GSAP (ilustração + passos)
  root: ElementRef<HTMLDivElement>;
  // Origem das coordenadas dos cards que viajam
  scene: ElementRef<HTMLDivElement>;
  // Google Forms começa preenchido e esvazia; Santa Avalia começa vazio e se preenche
  google: QuestionRefs;
  santa: QuestionRefs & { landings: ElementRef<HTMLSpanElement>[] };
  // Card do Google Forms, que pulsa em vermelho quando o export chega
  googlePanel: ElementRef<HTMLDivElement>;
  // Valor da nota final: aparece com o selo de pesos e some quando o form esvazia
  finalGrade: ElementRef;
  weightBadge: ElementRef<HTMLDivElement>;
  // [i] sai da questão i do Google Forms e encaixa na questão i do Santa Avalia
  jumpers: ElementRef<HTMLDivElement>[];
  // Faces dos badges: a do Santa Avalia viaja até a do Google Forms no export
  googleBadge: ElementRef<HTMLDivElement>;
  santaBadge: ElementRef<HTMLDivElement>;
}

interface IllustrationTimelineOptions {
  refs: IllustrationTimelineRefs;
  // Tamanho medido da cena; muda => âncoras e caminhos são recalculados
  size: { w: number; h: number };
  arcLift: number;
  jumperRotation: number;
  isVisible: boolean;
  paused: boolean;
}

// Duração do loop e momentos-chave (s)
const LOOP = 8.6;
const STEP_DIM = 0.45;
// Importação: cada card nasce, se destaca, viaja e encaixa; saídas escalonadas
const IMPORT_AT = 0.5;
const STAGGER = 0.9;
const RISE = 0.35;
const TRAVEL = 1.2;
// Pesos aplicados: selo "Pesos" + nota final contando até o valor
const WEIGHTS_AT = 4;
const FINAL_GRADE = 8.6;
// Export: o badge do Santa Avalia viaja até o do Google Forms e o form esvazia
const EXPORT_AT = 5.6;
const FLY = 1.1;

// Arco cúbico: os dois pontos de controle ficam `lift` px acima do ponto mais alto
const arc = (from: Point, to: Point, lift: number) => {
  const top = Math.min(from.y, to.y) - lift;
  return `M${from.x},${from.y} C${from.x},${top} ${to.x},${top} ${to.x},${to.y}`;
};

// Arco suave no sentido das fibras: uma única curva, sem inflexão, que se afasta
// ~9% da distância no meio do trajeto (y no largo, x no empilhado).
// `bow` = -1 curva para cima/esquerda, 1 para baixo/direita
const ARC_BOW = [-1, -1, 1];
const fiberPath = (from: Point, to: Point, bow: number) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const horizontal = Math.abs(dx) >= Math.abs(dy);
  // Pico de uma cúbica com os dois controles iguais = 3/4 do desvio deles
  const offset = Math.abs(horizontal ? dx : dy) * 0.12 * bow;
  const control = (t: number) =>
    horizontal
      ? `${from.x + dx * t},${from.y + dy * t + offset}`
      : `${from.x + dx * t + offset},${from.y + dy * t}`;
  return `M${from.x},${from.y} C${control(0.3)} ${control(0.7)} ${to.x},${to.y}`;
};

export const useIllustrationTimeline = ({
  refs,
  size,
  arcLift,
  jumperRotation,
  isVisible,
  paused,
}: IllustrationTimelineOptions) => {
  const loopRef = useRef<gsap.core.Timeline | null>(null);
  const visibleRef = useRef(isVisible);
  visibleRef.current = isVisible;

  useGSAP(
    () => {
      const scene = refs.scene.current;
      if (!scene || !size.w) return;

      const sceneRect = scene.getBoundingClientRect();
      // Centro de um elemento já com a projeção 3D aplicada, relativo à cena
      const center = (ref: ElementRef): Point => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return { x: 0, y: 0 };
        return { x: r.left + r.width / 2 - sceneRect.left, y: r.top + r.height / 2 - sceneRect.top };
      };
      const elements = <T extends Element>(list: ElementRef<T>[]) =>
        list.map((ref) => ref.current).filter((el): el is T => !!el);

      const cards = elements(refs.jumpers);
      const landings = elements(refs.santa.landings);
      const slots = elements(refs.santa.slots);
      const contents = elements(refs.santa.contents);
      const googleSlots = elements(refs.google.slots);
      const googleContents = elements(refs.google.contents);
      const googlePanel = refs.googlePanel.current;
      const weightBadge = refs.weightBadge.current;
      const googleBadge = refs.googleBadge.current;
      const santaBadge = refs.santaBadge.current;
      const grade = refs.finalGrade.current;
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
      if (cards.length !== 3 || contents.length !== 3 || googleContents.length !== 3) return;
      if (!googlePanel || !weightBadge || !googleBadge || !santaBadge || !grade) return;

      // Nota final contando até o valor quando os pesos são aplicados
      const counter = { value: FINAL_GRADE };
      const renderGrade = () => {
        grade.textContent = counter.value.toFixed(1).replace(".", ",");
      };

      // Âncoras medidas: questão de origem e de destino de cada card
      const routes = refs.google.questions.map((from, index) => ({
        from: center(from),
        to: center(refs.santa.questions[index]),
      }));
      const santaBadgeCenter = center(refs.santaBadge);
      const googleBadgeCenter = center(refs.googleBadge);
      const exportTarget = {
        x: googleBadgeCenter.x - santaBadgeCenter.x,
        y: googleBadgeCenter.y - santaBadgeCenter.y,
      };

      // Repouso (= início e fim do loop): Google Forms preenchido, Santa Avalia vazio e
      // nenhum card solto
      const setRest = () => {
        gsap.set(cards, { xPercent: -50, yPercent: -50, rotation: jumperRotation, scale: 1, autoAlpha: 0 });
        cards.forEach((card, index) => gsap.set(card, routes[index].from));
        gsap.set(googleContents, { autoAlpha: 1, y: 0 });
        gsap.set(googleSlots, { autoAlpha: 0 });
        gsap.set(googlePanel, { "--export-pulse": 0 });
        gsap.set(contents, { autoAlpha: 0, y: 0 });
        gsap.set(slots, { autoAlpha: 1 });
        gsap.set(landings, { autoAlpha: 0 });
        gsap.set(weightBadge, { scale: 0, autoAlpha: 0 });
        gsap.set(grade, { autoAlpha: 0, scale: 1 });
        gsap.set(steps, { opacity: STEP_DIM });
        gsap.set(santaBadge, { x: 0, y: 0, scale: 1, autoAlpha: 1 });
        gsap.set(googleBadge, { scale: 1 });
        counter.value = FINAL_GRADE;
        renderGrade();
      };

      // Composição completa e parada: form preenchido, selo de pesos, nota e passos acesos
      const setFilled = () => {
        gsap.set(contents, { autoAlpha: 1 });
        gsap.set(slots, { autoAlpha: 0 });
        gsap.set([weightBadge, grade], { scale: 1, autoAlpha: 1 });
        gsap.set(steps, { opacity: 1 });
      };

      const mm = gsap.matchMedia();

      mm.add(
        { reduce: "(prefers-reduced-motion: reduce)", motion: "(prefers-reduced-motion: no-preference)" },
        (context) => {
          setRest();

          // Playground (comparar com a referência) e menos movimento: estado final parado
          if (paused || context.conditions?.reduce) {
            setFilled();
            return;
          }

          const tl = gsap.timeline({ repeat: -1, paused: !visibleRef.current });
          loopRef.current = tl;

          // 0,5 a 3,9s: cada card nasce sobre a questão de origem (que fica vazia), se
          // destaca, segue as fibras num arco suave, encaixa na questão de destino e se
          // dissolve nela, que se preenche
          cards.forEach((card, index) => {
            const { from, to } = routes[index];
            const at = IMPORT_AT + index * STAGGER;
            const dock = at + RISE + TRAVEL;

            tl.fromTo(
              card,
              { scale: 0.9, autoAlpha: 0 },
              { scale: 1.08, autoAlpha: 1, duration: RISE, ease: "back.out(2)", immediateRender: false },
              at,
            )
              .to(googleContents[index], { autoAlpha: 0, y: -4, duration: 0.3, ease: "power2.in" }, at)
              .to(googleSlots[index], { autoAlpha: 1, duration: 0.3 }, at + 0.15)
              .to(card, { motionPath: { path: fiberPath(from, to, ARC_BOW[index]) }, duration: TRAVEL, ease: "sine.inOut" }, at + RISE)
              // Endireita aos poucos e chega reto na questão
              .to(card, { rotation: 0, scale: 1, duration: TRAVEL, ease: "sine.inOut" }, at + RISE)
              .to(card, { scale: 0.94, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, dock - 0.05)
              .to(slots[index], { autoAlpha: 0, duration: 0.3 }, dock - 0.1)
              .fromTo(
                contents[index],
                { autoAlpha: 0, y: 4 },
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out", immediateRender: false },
                dock,
              )
              .to(landings[index], { autoAlpha: 1, duration: 0.2 }, dock)
              .to(landings[index], { autoAlpha: 0, duration: 0.6 }, dock + 0.6)
              // Volta à origem, invisível, para o próximo loop
              .set(card, { ...from, rotation: jumperRotation }, dock + 0.4);
          });
          // Selo de pesos entra com scale pop e, com ele, a nota final aparece contando;
          // passos acendem em sequência
          tl.to(weightBadge, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(2.2)" }, WEIGHTS_AT)
            .fromTo(
              grade,
              { autoAlpha: 0, scale: 0.8 },
              { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false },
              WEIGHTS_AT + 0.2,
            )
            .fromTo(
              counter,
              { value: 0 },
              { value: FINAL_GRADE, duration: 0.9, ease: "power2.out", onUpdate: renderGrade, immediateRender: false },
              WEIGHTS_AT + 0.2,
            );
          steps.forEach((step, index) => tl.to(step, { opacity: 1, duration: 0.4 }, WEIGHTS_AT + index * 0.5));

          // 5,6 a 7,6s: export. O badge do Santa Avalia viaja até o do Google Forms e é
          // absorvido; o Google Forms pulsa em vermelho e volta preenchido, e o Santa
          // Avalia esvazia para recomeçar
          const arrive = EXPORT_AT + FLY;
          tl.to(santaBadge, { motionPath: { path: arc({ x: 0, y: 0 }, exportTarget, arcLift) }, duration: FLY, ease: "power1.inOut" }, EXPORT_AT)
            .to(santaBadge, { scale: 1.12, duration: FLY / 2, ease: "sine.out" }, EXPORT_AT)
            .to(santaBadge, { scale: 0.6, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, arrive - 0.15)
            .to(googleBadge, { scale: 1.14, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1 }, arrive - 0.05)
            .to(googlePanel, { "--export-pulse": 1, duration: 0.25, ease: "power2.out" }, arrive)
            .to(googlePanel, { "--export-pulse": 0, duration: 0.9, ease: "power2.inOut" }, arrive + 0.3)
            .to(googleSlots, { autoAlpha: 0, duration: 0.3, stagger: 0.12 }, arrive + 0.1)
            .to(googleContents, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.12 }, arrive + 0.15)
            .to(contents, { autoAlpha: 0, duration: 0.4, stagger: 0.12 }, EXPORT_AT + 0.2)
            .to(slots, { autoAlpha: 1, duration: 0.4, stagger: 0.12 }, EXPORT_AT + 0.3)
            .to(weightBadge, { scale: 0, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, EXPORT_AT + 0.2)
            .to(grade, { autoAlpha: 0, duration: 0.35 }, EXPORT_AT + 0.2)
            .to(steps, { opacity: STEP_DIM, duration: 0.6 }, EXPORT_AT + 0.4)
            .set(santaBadge, { x: 0, y: 0 }, arrive + 0.25)
            .to(santaBadge, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(2.4)" }, arrive + 0.3)
            .set({}, {}, LOOP);
        },
      );

      return () => {
        loopRef.current = null;
      };
    },
    { scope: refs.root, dependencies: [size.w, size.h, arcLift, jumperRotation, paused], revertOnUpdate: true },
  );

  // Só toca com a section na tela
  useEffect(() => {
    const action = isVisible ? "play" : "pause";
    loopRef.current?.[action]();
  }, [isVisible]);
};
