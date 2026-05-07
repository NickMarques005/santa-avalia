import { useRef, useState, useEffect, RefObject } from "react";

interface ContainerSize {
    width: number;
    height: number;
}

interface UseContainerSizeReturn<T extends HTMLElement> {
    ref: RefObject<T | null>;
    width: number;
    height: number;
}

/**
 * Measures the real rendered dimensions of an element via ResizeObserver.
 *
 * Optimizations:
 * - Uses contentBoxSize (avoids forced reflow)
 * - Single observer per element, disconnected on unmount
 * - State update only when dimensions actually change (avoids render storms)
 * - Reads initial size synchronously on mount via getBoundingClientRect
 *   so there is no frame where width === 0 on fast renders
 */
export function useContainerSize<T extends HTMLElement = HTMLDivElement>(): UseContainerSizeReturn<T> {
    const ref = useRef<T>(null);
    const [size, setSize] = useState<ContainerSize>({ width: 0, height: 0 });

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // Read initial size synchronously — avoids the donutSize > 0 guard flash
        const { width, height } = el.getBoundingClientRect();
        setSize({ width, height });

        const observer = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;

            const { inlineSize: nextWidth, blockSize: nextHeight } =
                entry.contentBoxSize?.[0] ?? {
                    inlineSize: entry.contentRect.width,
                    blockSize: entry.contentRect.height,
                };

            // Only update state when dimensions actually changed
            setSize((prev) => {
                if (prev.width === nextWidth && prev.height === nextHeight) return prev;
                return { width: nextWidth, height: nextHeight };
            });
        });

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return { ref, ...size };
}