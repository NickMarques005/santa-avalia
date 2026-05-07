import { useState, useCallback, useEffect, useRef } from "react";

export interface UseAutoPlaySliderOptions {
    total: number;
    autoPlayInterval?: number;
    onIndexChange?: (index: number) => void;
}

export interface UseAutoPlaySliderReturn {
    index: number;
    direction: number;
    isAnimating: boolean;
    goNext: () => void;
    goPrev: () => void;
    goTo: (i: number) => void;
    resetTimer: () => void;
}

const DEFAULT_INTERVAL = 16000;
const ANIMATION_DURATION = 450;

export function useAutoPlaySlider({
    total,
    autoPlayInterval = DEFAULT_INTERVAL,
    onIndexChange,
}: UseAutoPlaySliderOptions): UseAutoPlaySliderReturn {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const [isAnimating, setIsAnimating] = useState(false);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const go = useCallback(
        (nextIndex: number, dir: number) => {
            if (isAnimating) return;
            setIsAnimating(true);
            setDirection(dir);
            setIndex(nextIndex);
            onIndexChange?.(nextIndex);
            setTimeout(() => setIsAnimating(false), ANIMATION_DURATION);
        },
        [isAnimating, onIndexChange]
    );

    const goNext = useCallback(() => {
        go((index + 1) % total, 1);
    }, [go, index, total]);

    const goPrev = useCallback(() => {
        go((index - 1 + total) % total, -1);
    }, [go, index, total]);

    const goTo = useCallback(
        (i: number) => {
            if (i === index) return;
            go(i, i > index ? 1 : -1);
        },
        [go, index]
    );

    const resetTimer = useCallback(() => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(goNext, autoPlayInterval);
    }, [goNext, autoPlayInterval]);

    useEffect(() => {
        if (total <= 1) return;
        resetTimer();
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [resetTimer, total]);

    return { index, direction, isAnimating, goNext, goPrev, goTo, resetTimer };
}