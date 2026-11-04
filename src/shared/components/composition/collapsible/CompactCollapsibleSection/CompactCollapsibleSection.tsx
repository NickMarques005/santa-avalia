import React, { useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { LuChevronDown } from "react-icons/lu";
import styles from "./CompactCollapsibleSection.module.scss";

interface CompactCollapsibleSectionProps {
  // Ícone/título/subtítulo — o conteúdo do cabeçalho é livre; o componente só dá a cor secundária.
  titleContent: React.ReactNode;
  // À direita do título (contagens, selos). Não faz parte do botão de expandir.
  extraContent?: React.ReactNode;
  // Sem `children` vira só o cabeçalho (o conteúdo é renderizado por fora, ex.: linhas de uma lista virtualizada).
  children?: React.ReactNode;
  // Não controlado: só lido na montagem — remonte por `key` para reabrir/recolher de fora.
  defaultExpanded?: boolean;
  // Controlado: o pai guarda o estado (necessário quando o componente pode ser desmontado, como numa lista virtualizada).
  expanded?: boolean;
  className?: string;
  contentClassName?: string;
  onToggle?: (isExpanded: boolean) => void;
}

// Variante secundária e sem moldura (sem borda, fundo ou padding) do CustomCollapsibleSection:
// uma linha clicável com chevron + conteúdo recolhível.
const CompactCollapsibleSection: React.FC<CompactCollapsibleSectionProps> = ({
  titleContent,
  extraContent,
  children,
  defaultExpanded = false,
  expanded,
  className,
  contentClassName,
  onToggle,
}) => {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isExpanded = expanded ?? internalExpanded;

  const toggle = () => {
    if (expanded === undefined) setInternalExpanded(!isExpanded);
    onToggle?.(!isExpanded);
  };

  return (
    <div className={clsx(styles.container, className)}>
      <div className={styles.header}>
        <button type="button" className={styles.toggle} aria-expanded={isExpanded} onClick={toggle}>
          <LuChevronDown size={16} className={clsx(styles.chevron, isExpanded && styles.chevronOpen)} />
          <span className={styles.title}>{titleContent}</span>
        </button>
        {extraContent && <div className={styles.extra}>{extraContent}</div>}
      </div>

      {children != null && (
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              className={styles.contentWrapper}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
            >
              <div className={clsx(styles.content, contentClassName)}>{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};

export default CompactCollapsibleSection;
