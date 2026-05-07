import { useEffect, useState, RefObject } from 'react';

export interface SubmenuPosition {
  top: number;
  left: number;
  openLeft: boolean;
}

export interface UseSubmenuPositionOptions {
  isOpen: boolean;
  parentRef: RefObject<HTMLElement | null>;
  submenuRef: RefObject<HTMLElement | null>;
  offset?: number;
}

export const useSubmenuPosition = ({
  isOpen,
  parentRef,
  submenuRef,
  offset = 4,
}: UseSubmenuPositionOptions) => {
  const [position, setPosition] = useState<SubmenuPosition>({
    top: 0,
    left: 0,
    openLeft: false,
  });

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsReady(false);
      return;
    }

    // Aguarda ambos os refs estarem disponíveis
    const checkRefs = () => {
      if (parentRef.current && submenuRef.current) {
        setIsReady(true);
        return true;
      }
      return false;
    };

    // Tenta imediatamente
    if (checkRefs()) return;

    // Se não estiver pronto, usa requestAnimationFrame para próximo frame
    const rafId = requestAnimationFrame(() => {
      if (checkRefs()) return;
      
      // Fallback: tenta novamente após um curto delay
      const timeoutId = setTimeout(() => {
        checkRefs();
      }, 10);

      return () => clearTimeout(timeoutId);
    });

    return () => cancelAnimationFrame(rafId);
  }, [isOpen, parentRef, submenuRef]);

  useEffect(() => {
    if (!isReady || !isOpen || !parentRef.current || !submenuRef.current) return;

    const calculatePosition = () => {
      const parent = parentRef.current;
      const submenu = submenuRef.current;
      if (!parent || !submenu) return;

      const parentRect = parent.getBoundingClientRect();
      const submenuRect = submenu.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      let top = parentRect.top;
      let left = parentRect.right + offset;
      let openLeft = false;

      // Verifica se há espaço à direita
      if (left + submenuRect.width > viewportWidth - 10) {
        // Abre à esquerda
        left = parentRect.left - submenuRect.width - offset;
        openLeft = true;

        // Se não couber à esquerda também, força à direita com ajuste
        if (left < 10) {
          left = viewportWidth - submenuRect.width - 10;
          openLeft = false;
        }
      }

      // Ajuste vertical
      if (top + submenuRect.height > viewportHeight - 10) {
        top = viewportHeight - submenuRect.height - 10;
      }

      if (top < 10) {
        top = 10;
      }

      setPosition({ top, left, openLeft });
    };

    // Calcula posição imediatamente
    calculatePosition();

    // Recalcula em resize
    window.addEventListener('resize', calculatePosition);
    window.addEventListener('scroll', calculatePosition, true);

    return () => {
      window.removeEventListener('resize', calculatePosition);
      window.removeEventListener('scroll', calculatePosition, true);
    };
  }, [isReady, isOpen, offset, parentRef, submenuRef]);

  return { ...position, isReady };
};