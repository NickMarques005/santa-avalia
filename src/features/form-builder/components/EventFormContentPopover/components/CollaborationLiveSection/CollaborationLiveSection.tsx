import React, { useMemo } from "react";
import styles from "./CollaborationLiveSection.module.scss";
import { CollaborationLiveSectionProps } from "./types";
import { LuUsers } from "react-icons/lu";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import type { CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";

const formatActiveActorsSummary = (names: string[]): string => {
  if (names.length === 1) return `${names[0]} está editando`;
  if (names.length === 2) return `${names[0]} e ${names[1]} estão editando`;
  const [first, second, ...rest] = names;
  return `${first}, ${second} e mais ${rest.length} estão editando`;
};

const CollaborationLiveSection: React.FC<CollaborationLiveSectionProps> = ({
  activeActors,
}) => {
  const entries = useMemo<CollaborationEntry<"document", "presence">[]>(
    () =>
      activeActors.map((actor) => ({
        actor,
        targetType: "document" as const,
        objectId: "document",
        field: "presence" as const,
      })),
    [activeActors],
  );

  const hasActors = activeActors.length > 0;

  return (
    <section className={styles.sectionCollaboration}>
      <span className={styles.iconWrap} aria-hidden="true">
        <LuUsers size={16} />
      </span>
      <div className={styles.content}>
        <span className={styles.title}>Colaborando agora</span>
        {hasActors ? (
          <div className={styles.presenceRow}>
            <ObjectPresenceBadge
              entries={entries}
              labelRenderer={(entry) =>
                `${entry.actor.name} está no formulário`
              }
            />
            <span className={styles.summaryText}>
              {formatActiveActorsSummary(
                activeActors.map((actor) => actor.name),
              )}
            </span>
          </div>
        ) : (
          <span className={styles.emptyText}>Só você por aqui</span>
        )}
      </div>
    </section>
  );
};

export default CollaborationLiveSection;
