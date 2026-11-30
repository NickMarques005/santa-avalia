import React, { useMemo } from "react";
import { LuArrowRight } from "react-icons/lu";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider";
import SkeletonSliderCard from "@/shared/components/feedback/skeleton/card/SkeletonSliderCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FiCalendar } from "react-icons/fi";
import { AdminEventItem } from "@/shared/types/event/event.item.types";
import styles from "./AdminEventsAttentionSection.module.scss";
import { useAdminEventsBehavior } from "../../../hooks/useAdminEventsBehavior";
import AdminEventSliderCard from "@/features/admin/pages/AdminDashboardPage/components/AdminEventSliderCard";
import { getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminManageEventPaths } from "@/shared/constants/paths/app/admin/adminPaths";

interface AdminEventsAttentionSectionProps {
  onViewAll?: () => void;
}

const ITEM_WIDTH = 220;

const AdminEventsAttentionSection: React.FC<
  AdminEventsAttentionSectionProps
> = () => {
  const { events, isLoading } = useAdminEventsBehavior();

  const loadingComponent = useMemo(
    () => (
      <div className={styles.skeletonRow}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            style={{ width: ITEM_WIDTH, minWidth: ITEM_WIDTH }}
            className={styles.skeletonItem}
          >
            <SkeletonSliderCard />
          </div>
        ))}
      </div>
    ),
    [],
  );

  const emptyComponent = useMemo(
    () => (
      <EmptyStateFallback
        size="medium"
        title="Nenhum evento requer atenção"
        description="Todos os eventos estão dentro do esperado."
        icon={<FiCalendar />}
      />
    ),
    [],
  );

  return (
    <DashboardCardSection
      header={{
        title: "Eventos que precisam de atenção",
        subtitle: "Ordenados por urgência operacional",
        actionSlot: (
          <ButtonLink
            to={CompleteAdminManageEventPaths.ROOT}
            variant="outline"
            scheme="admin"
            size="sm"
          >
            Ver todos
            <LuArrowRight size={13} />
          </ButtonLink>
        ),
      }}
      className={styles.card}
    >
      <div className={styles.sliderWrap}>
        <CustomAnimatedSlider<AdminEventItem>
          items={events}
          renderItem={(event) => (
            <AdminEventSliderCard
              event={event}
              to={getEventViewPath(event.id)}
            />
          )}
          loading={isLoading}
          loadingComponent={loadingComponent}
          emptyComponent={emptyComponent}
          itemWidth={ITEM_WIDTH}
          gap={14}
          showArrows={true}
          autoPlay={false}
          loadThrottleMs={700}
        />
      </div>
    </DashboardCardSection>
  );
};

export default AdminEventsAttentionSection;
