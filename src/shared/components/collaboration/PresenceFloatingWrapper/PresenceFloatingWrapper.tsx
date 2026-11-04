import React from "react";
import clsx from "clsx";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import type { ObjectPresenceBadgeProps } from "@/shared/components/collaboration/ObjectPresenceBadge/types";
import styles from "./PresenceFloatingWrapper.module.scss";

interface PresenceFloatingWrapperProps<
  TTargetType extends string = string,
  TField extends string = string,
> extends Pick<ObjectPresenceBadgeProps<TTargetType, TField>, "entries" | "labelRenderer"> {
  children: React.ReactNode;
  className?: string;
  // Ocupa a célula do pai (height/flex: 1) — o padrão dos cards de grid. Desligue quando o pai
  // já dimensiona o wrapper (ex: coluna com largura mínima própria, painel `display: flex`).
  fill?: boolean;
  // Distância da borda direita do card até o badge.
  right?: string;
}

// Envolve um card e faz o badge de presença ("Fulano está editando") flutuar na borda superior
// direita dele. Centraliza o posicionamento e o dimensionamento (flex/height) que antes cada card
// repetia localmente. Sem `entries` o badge some e o wrapper vira só um contêiner relativo.
const PresenceFloatingWrapper = <
  TTargetType extends string = string,
  TField extends string = string,
>({
  entries,
  labelRenderer,
  children,
  className,
  fill = true,
  right,
}: PresenceFloatingWrapperProps<TTargetType, TField>) => (
  <div
    className={clsx(styles.wrapper, fill && styles.fill, className)}
    style={right ? ({ "--presence-right": right } as React.CSSProperties) : undefined}
  >
    {entries.length > 0 && (
      <ObjectPresenceBadge
        entries={entries}
        labelRenderer={labelRenderer}
        className={styles.stack}
      />
    )}
    {children}
  </div>
);

export default PresenceFloatingWrapper;
