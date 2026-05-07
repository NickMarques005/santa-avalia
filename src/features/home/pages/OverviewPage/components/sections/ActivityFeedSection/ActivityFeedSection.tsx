import React from "react";
import { LuActivity } from "react-icons/lu";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ActivityFeedCard, {
  ActivityFeedItem,
} from "./components/ActivityFeedCard/ActivityFeedCard";
import styles from "./ActivityFeedSection.module.scss";

interface ActivityFeedSectionProps {
  items: ActivityFeedItem[];
}

const ActivityFeedSection: React.FC<ActivityFeedSectionProps> = ({ items }) => {
  const sorted = [...items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <HomeCardSection
      header={{
        title: "Atividades Recentes",
        subtitle: "Últimas ações no sistema",
        actionSlot: (
          <a className={styles.viewAllLink} href={""}>
            Ver todas
          </a>
        ),
      }}
      className={styles.card}
    >
      {sorted.length === 0 ? (
        <div className={styles.empty}>
          <LuActivity size={28} strokeWidth={1.5} color="#d1d5db" />
          <span>Nenhuma atividade recente</span>
        </div>
      ) : (
        <ul className={styles.list}>
          {sorted.map((item, i) => (
            <ActivityFeedCard
              key={item.id}
              item={item}
              isLast={i === sorted.length - 1}
            />
          ))}
        </ul>
      )}
    </HomeCardSection>
  );
};

export default ActivityFeedSection;
