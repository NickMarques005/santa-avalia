// hooks/UseExchangeSteps.ts
import { useState, useEffect, useCallback } from 'react';

const SWAP_INTERVAL    = 6000;
const EXCHANGE_ICON_SIZE = 64;

export interface UseExchangeStepsOptions {
    coinSize?:     number;
    swapInterval?: number;
}

export interface UseExchangeStepsReturn {
    swapped:        boolean;
    googleTargetX:  number;
    appTargetX:     number;
    trackWidth:     number;
    spring:         { type: 'spring'; stiffness: number; damping: number; mass: number };
    triggerSwap:    () => void;
}

export const useExchangeSteps = ({
    coinSize     = 92,
    swapInterval = SWAP_INTERVAL,
}: UseExchangeStepsOptions = {}): UseExchangeStepsReturn => {
    const [swapped, setSwapped] = useState(false);

    const triggerSwap = useCallback(() => setSwapped((s) => !s), []);

    useEffect(() => {
        const id = setInterval(triggerSwap, swapInterval);
        return () => clearInterval(id);
    }, [triggerSwap, swapInterval]);

    const gap        = 12;
    const trackWidth = coinSize * 2 + EXCHANGE_ICON_SIZE + gap * 2;

    const googleTargetX = swapped ? coinSize + EXCHANGE_ICON_SIZE + gap * 2 : 0;
    const appTargetX    = swapped ? 0 : coinSize + EXCHANGE_ICON_SIZE + gap * 2;

    const spring = {
        type:      'spring' as const,
        stiffness: 180,
        damping:   24,
        mass:      1.2,
    };

    return {
        swapped,
        googleTargetX,
        appTargetX,
        trackWidth,
        spring,
        triggerSwap,
    };
};