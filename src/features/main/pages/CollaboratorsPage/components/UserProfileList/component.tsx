// UserProfileList.tsx
import React from "react";
import UserProfileCard from "../../../../../../shared/components/card/user/UserProfileCard";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";
import { UserProfileListProps } from "./types";
import type { AppUser } from "@/shared/types/user/user.types";
import VirtualizedList from "@/shared/components/list/VirtualizedList";
import SkeletonProfileCard from "@/shared/components/skeleton/cards/SkeletonProfileCard";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import { FiSearch, FiUsers } from "react-icons/fi";

const UserProfileList: React.FC<UserProfileListProps> = ({
  users = [],
  loading = false,
  actions,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  virtualize = true,
  height = 480,
  itemHeight = 96,
  // IMPORTANT: make searchInput optional. If omitted (undefined), treat as "no search available".
  searchInput,
}) => {
  // Fallbacks usados quando existe funcionalidade de busca (searchInput foi passado)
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

  // Fallback genérico para listas sem busca
  const genericEmptyFallback = (
    <EmptyStateFallback
      size="medium"
      title="Nenhum usuário"
      description="Nenhum usuário encontrado."
      icon={<FiUsers />}
    />
  );

  // Decide qual fallback usar quando a lista estiver vazia.
  const chooseEmptyFallback = () => {
    if (searchInput === undefined) return genericEmptyFallback;
    if (searchInput === "") return promptSearchFallback;
    return noResultsFallback;
  };

  // fallback (não virtualizado)
  if (!virtualize) {
    return (
      <div>
        {loading && users.length === 0 ? (
          <SkeletonCardList items={3} />
        ) : users.length === 0 ? (
          // usa fallback escolhido
          chooseEmptyFallback()
        ) : (
          <div>
            {users.map((user: AppUser) => (
              <UserProfileCard
                key={user.id}
                user={user}
                variant="list"
                onView={() => actions.onView?.(user.id, user.username)}
                onAddToEvent={() => actions.onAddToEvent?.(user.id)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // virtualized path
  return (
    <VirtualizedList
      items={users}
      height={height}
      itemHeight={itemHeight}
      renderItem={(user: AppUser) => (
        <UserProfileCard
          key={user.id}
          user={user}
          variant="list"
          onView={() => actions.onView?.(user.id, user.username)}
          onAddToEvent={() => actions.onAddToEvent?.(user.id)}
        />
      )}
      onLoadMore={loadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}

      // initial / reload
      initialLoading={loading && users.length === 0}
      reloadLoading={loading && users.length > 0}

      initialLoadingComponent={
        <SkeletonCardList
          rowSpacing="8px"
          items={3}
          SkeletonComponent={
            <SkeletonProfileCard
              variant="horizontal"
              avatarSize="54px"
              cardHeight={`${itemHeight}px`}
            />
          }
        />
      }

      paginatedLoadingMode="skeleton"
      paginatedSkeletonCount={1}
      paginatedSkeletonItem={(index) => (
        <SkeletonProfileCard
          key={`skeleton-${index}`}
          variant="horizontal"
          avatarSize="54px"
          cardHeight={`${itemHeight}px`}
        />
      )}
      overscan={2}
      threshold={1}
      autoLoadLimit={2}
      loadMoreDebounceMs={1000}
      loadMoreThrottleMs={850}

      isEmpty={users.length === 0}
      emptyComponent={chooseEmptyFallback()}
    />
  );
};

export default UserProfileList;