import { useState, useRef, useCallback } from 'react';

export interface HighlightCardBehaviour {
  hovered:          boolean;
  videoRef:         React.RefObject<HTMLVideoElement | null>;
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
}

export const useHighlightCard = (): HighlightCardBehaviour => {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = useCallback(() => {
    setHovered(true);
    videoRef.current?.play().catch(() => {});
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  return { hovered, videoRef, handleMouseEnter, handleMouseLeave };
};