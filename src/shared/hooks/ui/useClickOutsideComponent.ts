import { useEffect } from "react";

interface UseClickOutsideParams {
  componentRef: React.RefObject<HTMLElement | null>;
  triggerRef: React.RefObject<HTMLElement | null>;
  onClickOutside: () => void;
  /**
   * Refs adicionais estáticos (ex: painéis fixos, tooltips)
   * Clicar nesses elementos NÃO acionará onClickOutside
   */
  additionalRefs?: ReadonlyArray<React.RefObject<HTMLElement | null>>;
  /**
   * Ref para Map de elementos dinâmicos (ex: items de menu)
   * Usado apenas para compatibilidade, mas recomenda-se usar additionalRefs
   */
  additionalRefsMap?: React.RefObject<Map<unknown, HTMLElement | null>>;
}

// Hook para detectar cliques fora de um componente
export const useClickOutsideComponent = ({
  componentRef,
  triggerRef,
  onClickOutside,
  additionalRefs = [],
  additionalRefsMap,
}: UseClickOutsideParams) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Verifica se clicou no componente principal
      const clickedInsideComponent =
        componentRef.current && componentRef.current.contains(target);

      // Verifica se clicou no trigger
      const clickedInsideTrigger =
        triggerRef.current && triggerRef.current.contains(target);

      // Verifica se clicou em alguma ref adicional estática
      const clickedInsideAdditionalRef = additionalRefs.some(
        (ref) => ref.current && ref.current.contains(target)
      );

      // Verifica se clicou em alguma ref do map dinâmico (compatibilidade)
      let clickedInsideMapRef = false;
      if (additionalRefsMap?.current) {
        for (const element of additionalRefsMap.current.values()) {
          if (element && element.contains(target)) {
            clickedInsideMapRef = true;
            break;
          }
        }
      }

      // Se clicou fora de tudo, aciona callback
      const clickedOutside =
        !clickedInsideComponent &&
        !clickedInsideTrigger &&
        !clickedInsideAdditionalRef &&
        !clickedInsideMapRef;

      if (clickedOutside) {
        onClickOutside();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [
    componentRef,
    triggerRef,
    onClickOutside,
    additionalRefs,
    additionalRefsMap,
  ]);
};