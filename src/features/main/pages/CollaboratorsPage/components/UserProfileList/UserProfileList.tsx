import React from "react";
import UserProfileCard from "../../../../../../shared/components/display/card/user/UserProfileCard";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import { UserProfileListProps } from "./types";
import type { AppUser } from "@/shared/types/user/user.types";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonProfileCard from "@/shared/components/feedback/skeleton/card/SkeletonProfileCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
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

  const skeletonLoading = (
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
  );

  const renderCard = (user: AppUser) => (
    <UserProfileCard
      user={user}
      variant="list"
      onView={() => actions.onView?.(user.id, user.username)}
      onAddToEvent={() => actions.onAddToEvent?.(user.id)}
    />
  );

  if (!virtualize) {
    return (
      <BaseList
        items={users}
        renderItem={renderCard}
        initialLoading={loading && users.length === 0}
        reloadLoading={loading && users.length > 0}
        initialLoadingComponent={skeletonLoading}
        paginatedSkeletonCount={1}
        paginatedSkeletonItem={(index) => (
          <SkeletonProfileCard
            key={`skeleton-${index}`}
            variant="horizontal"
            avatarSize="54px"
            cardHeight={`${itemHeight}px`}
          />
        )}
        isEmpty={users.length === 0}
        emptyComponent={chooseEmptyFallback()}
        loadMore={loadMore}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
        autoLoadLimit={2}
        loadMoreDebounceMs={850}
        gap={8}
      />
    );
  }

  return (
    <VirtualizedList
      items={users}
      height={height}
      itemHeight={itemHeight}
      renderItem={(user: AppUser) => renderCard(user)}
      onLoadMore={loadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      initialLoading={loading && users.length === 0}
      reloadLoading={loading && users.length > 0}
      initialLoadingComponent={skeletonLoading}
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