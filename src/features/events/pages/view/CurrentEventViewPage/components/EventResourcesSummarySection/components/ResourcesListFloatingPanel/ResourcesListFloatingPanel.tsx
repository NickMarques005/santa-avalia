import React, { useState } from "react";
import clsx from "clsx";
import { LuLock, LuRefreshCw } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Pagination from "@/shared/components/navigation/pagination/BasePagination";
import Button from "@/shared/components/controls/toggle/button/Button";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import SkeletonAvatarRow from "@/shared/components/feedback/skeleton/row/SkeletonAvatarRow";
import {
  EVENT_VIEW_RESOURCES_PAGE_SIZE,
  useGetEventViewResourcesPage,
} from "@/features/events/services/useGetEventViewResourcesPage.api";
import {
  RESOURCE_TYPE_META,
  mapResourceItems,
} from "../../helpers/resourceListItems";
import styles from "./ResourcesListFloatingPanel.module.scss";
import type { ResourcesListFloatingPanelProps } from "./types";

// Fica dentro do BaseFloatingPanel (que só monta o filho aberto), então a
// página volta pra 1 toda vez que o painel é reaberto.
const PanelBody: React.FC<Omit<ResourcesListFloatingPanelProps, "isOpen">> = ({
  onClose,
  eventId,
  type,
}) => {
  const [page, setPage] = useState(1);
  const { title, icon, fallbackIcon } = RESOURCE_TYPE_META[type];

  const { data, isPending, isError, isPlaceholderData, refetch, isFetching } =
    useGetEventViewResourcesPage({ eventId, type, page });

  const total = data?.total ?? 0;
  const limit = data?.limit ?? EVENT_VIEW_RESOURCES_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const items = data ? mapResourceItems(type, data.data) : [];
  const restricted = data?.meta?.restricted === true;
  const rangeStart = (page - 1) * limit + 1;

  const renderBody = () => {
    if (isPending) {
      return (
        <div className={styles.list} aria-busy="true">
          {Array.from({ length: EVENT_VIEW_RESOURCES_PAGE_SIZE }, (_, i) => (
            <SkeletonAvatarRow
              key={i}
              avatarSize={34}
              lines={[{ width: "60%" }]}
              padding="0 0.5rem"
              className={styles.skeletonRow}
            />
          ))}
        </div>
      );
    }

    if (isError && !data) {
      return (
        <div className={styles.state}>
          <AlertMessage dismissible={false}
            variant="danger"
            title="Não foi possível carregar"
            description="Tente de novo em instantes."
          />
          <Button
            type="button"
            scheme="neutral"
            variant="outline"
            leftIcon={LuRefreshCw}
            loading={isFetching}
            onClick={() => refetch()}
          >
            Tentar de novo
          </Button>
        </div>
      );
    }

    if (restricted) {
      return (
        <div className={styles.state}>
          <LuLock size={22} aria-hidden="true" />
          <p className={styles.stateText}>
            Você não tem acesso à lista completa deste recurso.
          </p>
        </div>
      );
    }

    if (items.length === 0) {
      return (
        <div className={styles.state}>
          <p className={styles.stateText}>Nada para exibir.</p>
        </div>
      );
    }

    return (
      <ul
        className={clsx(styles.list, isPlaceholderData && styles.listLoading)}
        aria-busy={isPlaceholderData}
      >
        {items.map((item) => (
          <li key={item.id} className={styles.row} title={item.label}>
            <span className={styles.rowIcon}>
              {item.avatarUrl ? (
                <img src={item.avatarUrl} alt="" className={styles.rowImg} />
              ) : (
                (item.avatarNode ?? fallbackIcon)
              )}
            </span>
            <span className={styles.rowLabel}>{item.label}</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      <FloatingPanelHeader
        title={title}
        subtitle={
          data && !restricted
            ? `${total} ${total === 1 ? "item" : "itens"} no evento`
            : undefined
        }
        icon={icon}
        iconColor="#c8102e"
        onClose={onClose}
      />

      <FloatingPanelContent>
        {renderBody()}

        {items.length > 0 && !restricted && (
          <p className={styles.range} aria-live="polite">
            Exibindo {rangeStart}–{rangeStart + items.length - 1} de {total}
          </p>
        )}
      </FloatingPanelContent>

      {totalPages > 1 && !restricted && (
        <FloatingPanelFooter alignment="center">
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
            disabled={isPlaceholderData}
            size="sm"
            showFirstLast={false}
          />
        </FloatingPanelFooter>
      )}
    </>
  );
};

const ResourcesListFloatingPanel: React.FC<ResourcesListFloatingPanelProps> = ({
  isOpen,
  ...bodyProps
}) => (
  <BaseFloatingPanel
    isOpen={isOpen}
    onClose={bodyProps.onClose}
    size="sm"
    overflow="hidden"
  >
    <PanelBody {...bodyProps} />
  </BaseFloatingPanel>
);

export default ResourcesListFloatingPanel;
