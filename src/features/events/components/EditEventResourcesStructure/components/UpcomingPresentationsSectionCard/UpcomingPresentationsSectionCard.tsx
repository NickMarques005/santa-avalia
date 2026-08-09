import React from "react";
import { LuArrowRight, LuMapPin } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import styles from "./UpcomingPresentationsSectionCard.module.scss";
import { UpcomingPresentationItem } from "@/features/events/mocks/eventResourcesMockData";

interface UpcomingPresentationsSectionCardProps {
  items: UpcomingPresentationItem[];
}

const UpcomingPresentationsSectionCard: React.FC<UpcomingPresentationsSectionCardProps> = ({ items }) => (
  <PageSectionCard title="Próximas apresentações">
    <div className={styles.list}>
      {items.map((item) => (
        <div key={item.id} className={styles.item}>
          <div className={styles.dateBox}>
            <span className={styles.day}>{item.day}</span>
            <span className={styles.month}>{item.month}</span>
          </div>
          <div className={styles.info}>
            <span className={styles.title}>{item.title}</span>
            <span className={styles.meta}>
              {item.weekday} • {item.time}
            </span>
            <span className={styles.location}>
              <LuMapPin size={12} /> {item.location}
            </span>
          </div>
        </div>
      ))}
    </div>

    <ButtonLink
      href="#"
      variant="outline"
      scheme="primary"
      rightIcon={LuArrowRight}
      className={styles.viewAllLink}
    >
      Ver agenda completa
    </ButtonLink>
  </PageSectionCard>
);

export default UpcomingPresentationsSectionCard;
