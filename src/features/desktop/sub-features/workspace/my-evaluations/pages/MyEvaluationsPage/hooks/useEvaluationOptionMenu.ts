import { useState, useCallback } from "react";

export const useEvaluationOptionsMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggleMenu = useCallback((evaluationId: string) => {
    console.log("Avaliação acionada: ", evaluationId);
    setIsMenuOpen(prev => !prev);
  }, []);

  return { isMenuOpen, handleToggleMenu };
};