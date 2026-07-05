import React from "react";
import styles from "./RecentActivityCard.module.scss";
import { LuArrowRight } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";

interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  time: string;
  color: string;
}

const MOCK_ACTIVITIES: ActivityItem[] = [
  {
    id: "1",
    actor: "Ana Clara",
    action: "adicionou um membro",
    time: "Hoje, 10:24",
    color: "#ef4444",
  },
  {
    id: "2",
    actor: "Lucas",
    action: "alterou a função de Beatriz",
    time: "Ontem, 18:15",
    color: "#3b82f6",
  },
  {
    id: "3",
    actor: "Rafael",
    action: "aceitou o convite",
    time: "Ontem, 14:32",
    color: "#f97316",
  },
  {
    id: "4",
    actor: "Fernanda",
    action: "entrou no evento",
    time: "Ontem, 09:10",
    color: "#22c55e",
  },
];

const RecentActivityCard: React.FC = () => {
  return (
    <PageSectionCard title="Atividade recente">
      <div className={styles.feed}>
        {MOCK_ACTIVITIES.map((item) => (
          <div key={item.id} className={styles.feedItem}>
            <div className={styles.dot} style={{ background: item.color }} />
            <div className={styles.feedContent}>
              <p className={styles.feedText}>
                <strong>{item.actor}</strong> {item.action}
              </p>
              <span className={styles.feedTime}>{item.time}</span>
            </div>
          </div>
        ))}
      </div>

      <ButtonLink
        href="#"
        variant="outline"
        scheme="primary"
        size="md"
        rightIcon={LuArrowRight}
        className={styles.viewAllLink}
      >
        Ver toda a atividade
      </ButtonLink>
    </PageSectionCard>
  );
};

export default RecentActivityCard;
