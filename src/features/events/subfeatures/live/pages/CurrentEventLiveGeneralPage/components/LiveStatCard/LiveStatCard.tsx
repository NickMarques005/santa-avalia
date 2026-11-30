import React from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import styles from "./LiveStatCard.module.scss";

export type LiveStatTone = "teal" | "blue" | "purple" | "mint";

interface LiveStatCardProps {
  icon: IconType;
  tone: LiveStatTone;
  label: string;
  // número/valor principal (ex: "68/120", "00:42:15")
  value: React.ReactNode;
  // visual à direita do valor (ex: gráfico de rosca) — some em cards estreitos
  aside?: React.ReactNode;
  // conteúdo abaixo do valor (barra de progresso, avatares, legenda)
  footer?: React.ReactNode;
  className?: string;
}

// Card-container: as adaptações de tamanho (ícone, valor, aside) usam
// container query no próprio card, então ele se ajusta ao espaço que a grid
// (LiveStatCardGrid) lhe dá em vez de depender da largura da viewport.
const LiveStatCard: React.FC<LiveStatCardProps> = ({ icon: Icon, tone, label, value, aside, footer, className }) => (
  <article className={clsx(styles.card, styles[`tone-${tone}`], className)}>
    <div className={styles.inner}>
      <span className={styles.iconTile} aria-hidden="true">
        <Icon size={22} color="currentColor" />
      </span>

      <span className={styles.label}>{label}</span>

      <div className={styles.body}>
        <div className={styles.value}>{value}</div>
        {aside && <div className={styles.aside}>{aside}</div>}
      </div>

      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  </article>
);

export default LiveStatCard;
