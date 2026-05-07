import { useEffect, useState, RefObject } from "react";

export interface MenuPosition {
  top: number;
  left: number;
}

export interface UseMenuPositionOptions {
  isOpen: boolean;
  initialPosition: { x: number; y: number } | null;
  menuRef: RefObject<HTMLElement | null>;
  offset?: number;
}

export const useMenuPosition = ({
  isOpen,
  initialPosition,
  menuRef,
  offset = 10,
}: UseMenuPositionOptions) => {
  const [position, setPosition] = useState<MenuPosition>({ top: 0, left: 0 });

  useEffect(() => {
    if (!isOpen || !initialPosition || !menuRef.current) return;

    const calculatePosition = () => {
      const menu = menuRef.current;
      if (!menu) return;

      const menuRect = menu.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      let { x, y } = initialPosition;

      // Ajuste horizontal
      if (x + menuRect.width > viewportWidth - offset) {
        // Menu à esquerda do cursor
        x = x - menuRect.width;

        // Se ainda sair, alinha com a borda direita
        if (x < offset) {
          x = viewportWidth - menuRect.width - offset;
        }
      }

      // Ajuste vertical
      if (y + menuRect.height > viewportHeight - offset) {
        // Menu acima do cursor
        y = y - menuRect.height;

        // Se ainda sair, alinha com a borda inferior
        if (y < offset) {
          y = viewportHeight - menuRect.height - offset;
        }
      }

      // Garante margens mínimas
      x = Math.max(
        offset,
        Math.min(x, viewportWidth - menuRect.width - offset)
      );
      y = Math.max(
        offset,
        Math.min(y, viewportHeight - menuRect.height - offset)
      );

      setPosition({ top: y, left: x });
    };

    // Pequeno delay para o menu renderizar
    requestAnimationFrame(calculatePosition);

    window.addEventListener("resize", calculatePosition);
    return () => window.removeEventListener("resize", calculatePosition);
  }, [isOpen, initialPosition, offset, menuRef]);

  return position;
};
