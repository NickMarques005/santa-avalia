import { useEffect, useRef, useState } from "react";

interface UseTruncatedLabelListParams {
  labels: string[];
  containerRef: React.RefObject<HTMLElement | null>;
  reservedWidth?: number; // space to always reserve for the "+N" badge and icons
  separator?: string;
}

interface UseTruncatedLabelListResult {
  visibleLabels: string[];
  overflowCount: number;
  measureRef: React.RefObject<HTMLSpanElement | null>;
}

// Measures real rendered text width to decide, from right to left, how many
// full labels fit in the available container width — never cuts a label
// mid-word via ellipsis, only ever drops whole items into the "+N" count.
export function useTruncatedLabelList({
  labels,
  containerRef,
  reservedWidth = 40,
  separator = ", ",
}: UseTruncatedLabelListParams): UseTruncatedLabelListResult {
  const measureRef = useRef<HTMLSpanElement>(null);
  const [visibleCount, setVisibleCount] = useState(labels.length);

  useEffect(() => {
    const container = containerRef.current;
    const measurer = measureRef.current;
    if (!container || !measurer || labels.length === 0) {
      setVisibleCount(labels.length);
      return;
    }

    const compute = () => {
      const availableWidth = container.clientWidth - reservedWidth;
      if (availableWidth <= 0) {
        setVisibleCount(0);
        return;
      }

      // Binary-search-free linear scan: labels are typically few (1-10),
      // so a plain loop is simpler and fast enough.
      let fitCount = 0;
      for (let i = 1; i <= labels.length; i++) {
        const text = labels.slice(0, i).join(separator);
        measurer.textContent = text;
        const width = measurer.getBoundingClientRect().width;
        if (width <= availableWidth) {
          fitCount = i;
        } else {
          break;
        }
      }
      setVisibleCount(fitCount);
    };

    compute();

    const observer = new ResizeObserver(compute);
    observer.observe(container);
    return () => observer.disconnect();
  }, [labels, containerRef, reservedWidth, separator]);

  return {
    visibleLabels: labels.slice(0, visibleCount),
    overflowCount: labels.length - visibleCount,
    measureRef,
  };
}
