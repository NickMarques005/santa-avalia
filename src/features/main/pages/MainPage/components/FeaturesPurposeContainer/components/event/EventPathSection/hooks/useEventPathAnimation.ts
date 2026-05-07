// useEventPathAnimation.ts
import { useState, useRef, useEffect, useCallback } from 'react';
import { useInView, useAnimate }                    from 'framer-motion';
import {
    PHASE_B_OFFSET_MS,
    POWER_ON_STEP_MS,
    CONNECTOR_ANIM_MS,
    WAVE_STEP_DELAY_MS,
    WAVE_LOOP_PAUSE_MS,
    SPHERE_WAVE_RISE_S,
    SPHERE_WAVE_DECAY_S,
    CONNECTOR_WAVE_MS,
    SPHERE_SHADOW_OFF,
    SPHERE_SHADOW_IDLE,
    SPHERE_SHADOW_PEAK,
    SPHERE_BRIGHTNESS_OFF,
    SPHERE_BRIGHTNESS_IDLE,
    SPHERE_BRIGHTNESS_PEAK,
    RING_SHADOW_IDLE,
    ICON_SIZE_BASE,
    ICON_SIZE_PEAK,
} from '../constants/eventPathAnimations';

const N = 4;

export type AnimationPhase = 'idle' | 'entering' | 'wave';

export interface EventPathAnimationState {
    containerRef:        (node: HTMLDivElement | null) => void;
    isInView:            boolean;
    poweredOn:           boolean[];
    connectorFill:       boolean[];
    connectorShimmerKey: number[];
    connectorShimmerOn:  boolean[];
    connectorWaveKey:    number[];
    connectorWaveOn:     boolean[];
}

const makeTimerSet = () => {
    const ids: ReturnType<typeof setTimeout>[] = [];
    const add        = (fn: () => void, ms: number) => {
        const id = setTimeout(fn, ms);
        ids.push(id);
        return id;
    };
    const disposeAll = () => { ids.forEach(clearTimeout); ids.length = 0; };
    return { add, disposeAll };
};

export const useEventPathAnimation = (): EventPathAnimationState => {
    const [scope, animate] = useAnimate<HTMLDivElement>();

    const inViewRef = useRef<HTMLDivElement | null>(null);
    const isInView  = useInView(inViewRef, { once: true, margin: '-50px' });

    const containerRef = useCallback((node: HTMLDivElement | null) => {
        (scope as React.MutableRefObject<HTMLDivElement | null>).current = node;
        inViewRef.current = node;
    }, [scope]);

    const [poweredOn,           setPoweredOn]           = useState<boolean[]>(Array(N).fill(false));
    const [connectorFill,       setConnectorFill]       = useState<boolean[]>(Array(N - 1).fill(false));
    const [connectorShimmerKey, setConnectorShimmerKey] = useState<number[]>(Array(N - 1).fill(0));
    const [connectorShimmerOn,  setConnectorShimmerOn]  = useState<boolean[]>(Array(N - 1).fill(false));
    const [connectorWaveKey,    setConnectorWaveKey]    = useState<number[]>(Array(N - 1).fill(0));
    const [connectorWaveOn,     setConnectorWaveOn]     = useState<boolean[]>(Array(N - 1).fill(false));
    const [phase,               setPhase]               = useState<AnimationPhase>('idle');

    const introTimers = useRef(makeTimerSet());
    const waveTimers  = useRef(makeTimerSet());
    const hasStarted  = useRef(false);

    const sphereSel = (i: number) => `[data-sphere="${i}"]`;
    const ringSel   = (i: number) => `[data-ring="${i}"]`;
    const iconSel   = (i: number) => `[data-icon="${i}"]`;

    // ── Initial "off" state ───────────────────────────────────────────────────
    useEffect(() => {
        if (!scope.current) return;
        for (let i = 0; i < N; i++) {
            animate(sphereSel(i), { scale: 0.88, boxShadow: SPHERE_SHADOW_OFF, filter: SPHERE_BRIGHTNESS_OFF  }, { duration: 0 });
            animate(ringSel(i),   { opacity: 0,  scale: 1,  boxShadow: RING_SHADOW_IDLE                        }, { duration: 0 });
            animate(iconSel(i),   { scale: 1,    opacity: 0.70                                                  }, { duration: 0 });
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ── Power-on a single sphere (Phase B) ────────────────────────────────────
    const powerOnSphere = useCallback((i: number) => {
        animate(sphereSel(i), { scale: 1, boxShadow: SPHERE_SHADOW_IDLE, filter: SPHERE_BRIGHTNESS_IDLE }, {
            type: 'spring', stiffness: 250, damping: 14, mass: 0.7,
        });
        animate(iconSel(i), { scale: 1, opacity: 1 }, {
            type: 'spring', stiffness: 250, damping: 14, mass: 0.7,
        });

        // Ring idle loop starts after spring settles — only used in Phase B
        setTimeout(() => {
            animate(ringSel(i), {
                opacity:   [0, 0.38, 0.62, 0.38],
                scale:     [0.85, 1, 1.09, 1],
                boxShadow: RING_SHADOW_IDLE,
            }, {
                duration: 2.8,
                repeat:   Infinity,
                ease:     'easeInOut',
            });
        }, 600);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [animate]);

    // ── Wave-pulse a single sphere (Phase C) ─────────────────────────────────
    // Replaces ring animation with a subtle sphere scale bounce.
    // Ring is cancelled (opacity 0) before the bounce so they don't compete.
    const wavePulseSphere = useCallback((i: number) => {
        const decayEase = [0.18, 0, 0.35, 1] as [number, number, number, number];

        // Stop ring loop — fade it out so it doesn't fight the scale bounce
        animate(ringSel(i), { opacity: 0, scale: 1 }, { duration: 0.18, ease: 'easeOut' });

        // Glow peak on sphere surface
        animate(sphereSel(i), {
            boxShadow: SPHERE_SHADOW_PEAK,
            filter:    SPHERE_BRIGHTNESS_PEAK,
        }, { duration: SPHERE_WAVE_RISE_S, ease: 'easeOut' });

        animate(iconSel(i), {
            scale: ICON_SIZE_PEAK / ICON_SIZE_BASE, opacity: 1,
        }, { duration: SPHERE_WAVE_RISE_S, ease: 'easeOut' });

        // Scale bounce: spring gives the natural bouncing feel
        // Runs slightly after glow peak so the two sensations layer, not compete
        const bounceDelay = SPHERE_WAVE_RISE_S * 1000 * 0.6;
        setTimeout(() => {
            animate(sphereSel(i), { scale: 1.04 }, {
                type:      'spring',
                stiffness: 420,
                damping:   10,
                mass:      0.6,
            });
        }, bounceDelay);

        // Decay: glow fades, sphere scale returns to 1, ring fades back in
        const decayDelay = SPHERE_WAVE_RISE_S * 1000 + 60;
        setTimeout(() => {
            animate(sphereSel(i), {
                scale:     1,
                boxShadow: SPHERE_SHADOW_IDLE,
                filter:    SPHERE_BRIGHTNESS_IDLE,
            }, { duration: SPHERE_WAVE_DECAY_S, ease: decayEase });

            animate(iconSel(i), { scale: 1 }, {
                duration: SPHERE_WAVE_DECAY_S, ease: decayEase,
            });

            // Ring comes back into its idle loop after the scale settles
            setTimeout(() => {
                animate(ringSel(i), {
                    opacity:   [0, 0.38, 0.62, 0.38],
                    scale:     [0.85, 1, 1.09, 1],
                    boxShadow: RING_SHADOW_IDLE,
                }, {
                    duration:    2.8,
                    repeat:      Infinity,
                    ease:        'easeInOut',
                });
            }, SPHERE_WAVE_DECAY_S * 1000 * 0.8);
        }, decayDelay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [animate]);

    // ── Phase B: power-on sequence ────────────────────────────────────────────
    const runPowerOn = useCallback(() => {
        const { add } = introTimers.current;

        for (let i = 0; i < N; i++) {
            const sphereDelay  = i * (POWER_ON_STEP_MS + CONNECTOR_ANIM_MS);
            const shimmerStart = sphereDelay + POWER_ON_STEP_MS;
            const fillStart    = shimmerStart + CONNECTOR_ANIM_MS;

            add(() => {
                setPoweredOn(prev => { const n = [...prev]; n[i] = true; return n; });
                powerOnSphere(i);
            }, sphereDelay);

            if (i < N - 1) {
                add(() => {
                    setConnectorShimmerOn(prev  => { const n = [...prev]; n[i] = true; return n; });
                    setConnectorShimmerKey(prev => { const n = [...prev]; n[i]++;       return n; });
                }, shimmerStart);

                add(() => {
                    setConnectorShimmerOn(prev => { const n = [...prev]; n[i] = false; return n; });
                    setConnectorFill(prev      => { const n = [...prev]; n[i] = true;  return n; });
                }, fillStart);
            }
        }

        const allOnAt = (N - 1) * (POWER_ON_STEP_MS + CONNECTOR_ANIM_MS) + POWER_ON_STEP_MS + 300;
        add(() => setPhase('wave'), allOnAt);
    }, [powerOnSphere]);

    // ── Trigger A + B when in viewport ───────────────────────────────────────
    useEffect(() => {
        if (!isInView || hasStarted.current) return;
        hasStarted.current = true;
        setPhase('entering');

        const introTimerSet = introTimers.current;
        const id = setTimeout(runPowerOn, PHASE_B_OFFSET_MS);

        return () => {
            clearTimeout(id);
            introTimerSet.disposeAll();
        };
    }, [isInView, runPowerOn]);

    // ── Phase C: wave loop ────────────────────────────────────────────────────
    useEffect(() => {
        if (phase !== 'wave') return;

        const totalElements = 2 * N - 1;
        const cancelledRef  = { value: false };
        const waveTimerSet  = waveTimers.current;

        const pulseConnector = (i: number, offset: number) => {
            waveTimerSet.add(() => {
                setConnectorWaveOn(prev  => { const n = [...prev]; n[i] = true;  return n; });
                setConnectorWaveKey(prev => { const n = [...prev]; n[i]++;        return n; });
            }, offset);
            waveTimerSet.add(() => {
                setConnectorWaveOn(prev => { const n = [...prev]; n[i] = false; return n; });
            }, offset + CONNECTOR_WAVE_MS);
        };

        const runWave = () => {
            if (cancelledRef.value) return;
            waveTimerSet.disposeAll();

            for (let el = 0; el < totalElements; el++) {
                const offset   = el * WAVE_STEP_DELAY_MS;
                const isSphere = el % 2 === 0;
                const idx      = Math.floor(el / 2);

                if (isSphere) {
                    waveTimerSet.add(() => {
                        if (!cancelledRef.value) wavePulseSphere(idx);
                    }, offset);
                } else {
                    pulseConnector(idx, offset);
                }
            }

            const waveDuration = (totalElements - 1) * WAVE_STEP_DELAY_MS;
            waveTimerSet.add(
                () => { if (!cancelledRef.value) runWave(); },
                waveDuration + WAVE_LOOP_PAUSE_MS,
            );
        };

        const startId = setTimeout(() => {
            if (!cancelledRef.value) runWave();
        }, 500);

        return () => {
            cancelledRef.value = true;
            clearTimeout(startId);
            waveTimerSet.disposeAll();
            setConnectorWaveOn(Array(N - 1).fill(false));
        };
    }, [phase, wavePulseSphere]);

    return {
        containerRef,
        isInView,
        poweredOn,
        connectorFill,
        connectorShimmerKey,
        connectorShimmerOn,
        connectorWaveKey,
        connectorWaveOn,
    };
};