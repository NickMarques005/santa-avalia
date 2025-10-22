import { useEffect, useState } from "react";

export default function useMinimumDurationLoading(isLoading: boolean, minDuration = 1000) {
  const [visible, setVisible] = useState(isLoading);

  useEffect(() => {
    let timeout: number | undefined;

    if (isLoading) {
      setVisible(true); // inicia loading imediatamente
    } else if (visible) {
      // se estava visível, segura mais minDuration ms antes de sumir
      timeout = window.setTimeout(() => setVisible(false), minDuration);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [isLoading, minDuration, visible]);

  return visible;
}