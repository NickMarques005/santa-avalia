import React from "react";
import clsx from "clsx";
import styles from "./SearchWrap.module.scss";

interface SearchWrapProps {
  children: React.ReactNode;
  // Overrides para contextos específicos (ex: dentro de scrollable row)
  maxWidth?: string;
  minWidth?: string;
  // false = tamanho fixo pelo conteúdo, sem flex grow
  grow?: boolean;
  className?: string;
}

const SearchWrap: React.FC<SearchWrapProps> = ({
  children,
  maxWidth,
  minWidth,
  grow = true,
  className,
}) => (
  <div
    className={clsx(styles.searchWrap, !grow && styles.noGrow, className)}
    data-fill={maxWidth === "100%" || undefined}
    style={{
      ...(maxWidth !== undefined && { maxWidth }),
      ...(minWidth !== undefined && { minWidth }),
    }}
  >
    {children}
  </div>
);

export default SearchWrap;
