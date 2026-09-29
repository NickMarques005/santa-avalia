import { useMemo } from "react";
import clsx from "clsx";
import { getPresenceAvatarColor } from "@/shared/utils/ui/colors/getPresenceAvatarColor";
import styles from "./RemoteEditIndicator.module.scss";
import { RemoteEditIndicatorProps } from "./types";

// Indicador inline pra um campo específico ("Ana está editando"), sempre
// adjacente ao campo (nunca flutuante como ObjectPresenceBadge, que paira
// sobre o card inteiro). Some sozinho quando `entries` fica vazio.
const RemoteEditIndicator = <
  TTargetType extends string = string,
  TField extends string = string,
>({
  entries,
  className,
}: RemoteEditIndicatorProps<TTargetType, TField>) => {
  const actors = useMemo(() => {
    const seen = new Map<string, (typeof entries)[number]["actor"]>();
    entries.forEach((entry) => {
      if (!seen.has(entry.actor.id)) seen.set(entry.actor.id, entry.actor);
    });
    return Array.from(seen.values());
  }, [entries]);

  if (actors.length === 0) return null;

  const label =
    actors.length === 1
      ? `${actors[0].name} está editando`
      : `${actors.length} pessoas estão editando`;

  return (
    <span className={clsx(styles.indicator, className)}>
      <span
        className={styles.dot}
        style={{ color: getPresenceAvatarColor(actors[0].id) }}
        aria-hidden
      />
      {label}
    </span>
  );
};

export default RemoteEditIndicator;
