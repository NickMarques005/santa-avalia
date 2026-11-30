import { useState, useEffect, useRef } from 'react';
import { useAnimation, useInView }      from 'framer-motion';

const FULL_TEXT            = 'Inspire, Avalie';
const INITIAL_DELAY_MS     = 900;
const TYPING_INTERVAL_MS   = 75;
const PAUSE_AFTER_COMMA_MS = 950;

export interface CTAAnimationState {
  sectionRef:      React.RefObject<HTMLElement | null>;
  typedText:       string;
  showOutline:     boolean;
  pulseKey:        number;
  controls:        ReturnType<typeof useAnimation>;
  outlineControls: ReturnType<typeof useAnimation>;
  triggerPulse:    () => void;
}

export const useCTAAnimation = (): CTAAnimationState => {
  const [typedText,   setTypedText]   = useState('');
  const [showOutline, setShowOutline] = useState(false);
  const [pulseKey,    setPulseKey]    = useState(0);

  const controls        = useAnimation();
  const outlineControls = useAnimation();

  const sectionRef = useRef<HTMLElement>(null);
  const isInView   = useInView(sectionRef, { once: true, amount: 0.4 });

  useEffect(() => {
    if (isInView) controls.start('visible');
  }, [isInView, controls]);

  useEffect(() => {
    if (!isInView) {
      setTypedText('');
      setShowOutline(false);
      return;
    }

    // Guarda handles para cleanup garantido
    let commaTimeout:  ReturnType<typeof setTimeout>;
    let interval:      ReturnType<typeof setInterval>;

    const finishTyping = () => {
      setShowOutline(true);
    };

    // Função para iniciar a segunda parte da digitação após a vírgula
    const startSecondPhrase = (startIndex: number) => {
      let i = startIndex;
      interval = setInterval(() => {
        i++;
        setTypedText(FULL_TEXT.slice(0, i));
        if (i >= FULL_TEXT.length) {
          clearInterval(interval);
          finishTyping();
        }
      }, TYPING_INTERVAL_MS);
    };

    // Inicia a digitação da primeira frase após o delay inicial
    const outerTimeout = setTimeout(() => {
      let i = 0;
      interval = setInterval(() => {
        i++;
        const slice = FULL_TEXT.slice(0, i);
        setTypedText(slice);

        // Pausa na vírgula
        if (FULL_TEXT[i - 1] === ',') {
          clearInterval(interval);
          commaTimeout = setTimeout(() => startSecondPhrase(i), PAUSE_AFTER_COMMA_MS);
          return;
        }

        if (i >= FULL_TEXT.length) {
          clearInterval(interval);
          finishTyping();
        }
      }, TYPING_INTERVAL_MS);
    }, INITIAL_DELAY_MS);

    return () => {
      clearTimeout(outerTimeout);
      clearTimeout(commaTimeout);
      clearInterval(interval);
    };
  }, [isInView]);

  // Animação do outline: após o texto completo, ele aparece com um delay e deslocamento
  useEffect(() => {
    if (!showOutline) return;
    outlineControls.start({
      opacity: 0.38,
      y: 28,
      x: -4,
      transition: { delay: 0.25, duration: 0.75, ease: 'easeOut' },
    });
  }, [showOutline, outlineControls]);

  // Animação do pulse
  const triggerPulse = () => setPulseKey(prev => prev + 1);

  return {
    sectionRef,
    typedText,
    showOutline,
    pulseKey,
    controls,
    outlineControls,
    triggerPulse,
  };
};