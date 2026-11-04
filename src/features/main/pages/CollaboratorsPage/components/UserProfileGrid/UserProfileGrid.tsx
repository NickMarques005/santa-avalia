// src/features/.../components/grid/UserProfileGrid.tsx
import React from "react";
import UserProfileCard from "../../../../../user/components/_cards/UserProfileCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import type { AppUser } from "@/features/user/types/user.types";
import styles from "./UserProfileGrid.module.scss";
import { UserProfileGridProps } from "./types";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import SkeletonProfileCard from "@/shared/components/feedback/skeleton/card/SkeletonProfileCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FiSearch, FiUsers } from "react-icons/fi";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

// Corpo do UserProfileCard (grid) sem o avatar: borda + padding + textos + badge
const CARD_BODY_HEIGHT = 88;

const UserProfileGrid: React.FC<UserProfileGridProps> = ({
  users = [],
  loading = false,
  actions,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  virtualize = true,
  columnWidth = 220,
  searchInput,
}) => {
  const { isTabletDown } = useResponsive();
  const avatarHeight = isTabletDown ? 160 : 180;
  const cardHeight = avatarHeight + CARD_BODY_HEIGHT;

  const skeletonCard = (
    <SkeletonProfileCard
      variant="vertical"
      avatarSize={`${avatarHeight}px`}
      cardHeight={`${cardHeight}px`}
    />
  );

  const noResultsFallback = (
    <EmptyStateFallback
      size="medium"
      title="Nenhum resultado"
      description="Não encontramos usuários com esses critérios. Tente outro termo ou remova filtros."
      icon={<FiSearch />}
    />
  );

  const promptSearchFallback = (
    <EmptyStateFallback
      size="medium"
      title="Procure por pessoas"
      description="Digite um nome, usuário ou e-mail para encontrar usuários."
      icon={<FiUsers />}
    />
  );

  const genericEmptyFallback = (
    <EmptyStateFallback
      size="medium"
      title="Nenhum usuário"
      description="Nenhum usuário encontrado."
      icon={<FiUsers />}
    />
  );

  const chooseEmptyFallback = () => {
    if (searchInput === undefined) return genericEmptyFallback;
    if (searchInput === "") return promptSearchFallback;
    return noResultsFallback;
  };

  if (!virtualize) {
    return (
      <div className={styles.gridContainer}>
        {loading && users.length === 0 ? (
          <SkeletonCardGrid
            items={3}
            cardMinWidth={columnWidth}
            cardHeight={`${cardHeight}px`}
            SkeletonRenderer={skeletonCard}
          />
        ) : users.length === 0 ? (
          chooseEmptyFallback()
        ) : (
          <div
            className={styles.gridCustom}
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(auto-fill, minmax(${columnWidth}px, 1fr))`,
              gap: 16,
              marginTop: 8,
            }}
          >
            {users.map((user) => (
              <UserProfileCard
                key={user.id}
                user={user}
                variant="grid"
                onView={() => actions.onView?.(user.id, user.username)}
                onAddToEvent={() => actions.onAddToEvent?.(user)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <VirtualizedGrid
      items={users}
      renderCard={(user: AppUser) => (
        <UserProfileCard
          key={user.id}
          user={user}
          variant="grid"
          onView={() => actions.onView?.(user.id, user.username)}
          onAddToEvent={() => actions.onAddToEvent?.(user)}
        />
      )}
      minCardWidth={columnWidth}
      rowHeight={cardHeight}
      gap={8}
      overscan={2}
      loadMore={loadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      initialLoading={loading && users.length === 0}
      reloadLoading={loading && users.length > 0}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridClassName={styles.gridCustom}
          cardMinWidth={columnWidth}
          SkeletonRenderer={skeletonCard}
          gridGap={8}
          maxColumns={4}
          items={8}
        />
      }
      paginatedLoadingMode="skeleton"
      paginatedSkeletonRows={1}
      paginatedSkeletonItem={() => skeletonCard}
      autoLoadLimit={2}
      className={styles.gridWrapper}
      containerStyle={{ width: "100%" }}
      loadMoreThrottleMs={2110}
      isEmpty={users.length === 0}
      emptyComponent={chooseEmptyFallback()}
    />
  );
};

export default UserProfileGrid;
