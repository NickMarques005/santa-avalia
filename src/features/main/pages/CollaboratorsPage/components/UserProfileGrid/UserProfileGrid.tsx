// src/features/.../components/grid/UserProfileGrid.tsx
import React from "react";
import UserProfileCard from "../../../../../../shared/components/display/card/user/UserProfileCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import type { AppUser } from "@/shared/types/user/user.types";
import styles from "./UserProfileGrid.module.scss";
import { UserProfileGridProps } from "./types";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import SkeletonProfileCard from "@/shared/components/feedback/skeleton/card/SkeletonProfileCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FiSearch, FiUsers } from "react-icons/fi";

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
          <SkeletonCardGrid items={3} cardHeight={"344px"} />
        ) : users.length === 0 ? (
          chooseEmptyFallback()
        ) : (
          <div
            className={styles.gridCustom}
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(auto-fill, minmax(${columnWidth}px, 1fr))`,
              gap: 16,
              marginTop: 8
            }}
          >
            {users.map((user) => (
              <UserProfileCard
                key={user.id}
                user={user}
                variant="grid"
                onView={() => actions.onView?.(user.id, user.username)}
                onAddToEvent={() => actions.onAddToEvent?.(user.id)}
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
          onAddToEvent={() => actions.onAddToEvent?.(user.id)}
        />
      )}
      minCardWidth={columnWidth}
      rowHeight={345}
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
          SkeletonComponent={
            <SkeletonProfileCard
              avatarSize={`${columnWidth}px`}
              variant="vertical"
              cardHeight="360px"
            />
          }
          items={8}
          cardHeight={"360px"}
        />
      }
      paginatedLoadingMode="skeleton"
      paginatedSkeletonRows={1}
      paginatedSkeletonItem={() => (
        <SkeletonProfileCard variant="vertical" avatarSize={`${columnWidth}px`} cardHeight="360px" />
      )}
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