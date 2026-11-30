import React from "react";
import clsx from "clsx";
import styles from "./SearchWrap.module.scss";

interface SearchWrapProps {
  children: React.ReactNode;
  // Largura preferida: o campo fica nela quando há espaço e encolhe (até o minWidth)
  // quando os vizinhos apertam. Sem ela, o campo cresce até o maxWidth.
  width?: string;
  // Overrides para contextos específicos (ex: dentro de scrollable row)
  maxWidth?: string;
  minWidth?: string;
  // false = tamanho fixo pelo conteúdo, sem flex grow
  grow?: boolean;
  className?: string;
}

const SearchWrap: React.FC<SearchWrapProps> = ({
  children,
  width,
  maxWidth,
  minWidth,
  grow = true,
  className,
}) => (
  <div
    className={clsx(
      styles.searchWrap,
      width !== undefined && styles.sized,
      !grow && styles.noGrow,
      className,
    )}
    data-fill={maxWidth === "100%" || undefined}
    style={{
      ...(width !== undefined && ({ "--search-width": width } as React.CSSProperties)),
      ...(maxWidth !== undefined && { maxWidth }),
      ...(minWidth !== undefined && { minWidth }),
    }}
  >
    {children}
  </div>
);

export default SearchWrap;
