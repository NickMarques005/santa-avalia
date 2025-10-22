// src/features/collaborators/pages/CollaboratorsLayout.tsx
import React, { useCallback } from "react";
import styles from "./CollaboratorsLayout.module.scss";
import SearchDynamicInputField from "@/shared/components/input/SearchDynamicInputField";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import UserProfileList from "../components/UserProfileList";
import UserProfileGrid from "../components/UserProfileGrid";
import { useUserProfileHandling } from "../hooks/useUserProfileHandling";
import useProfileCollections from "../hooks/useProfileCollections";
import PublicLayoutStructure from "@/features/app/components/PublicLayoutStructure";
import { useCollaboratorService } from "@/shared/hooks/api/user/useCollaboratorsService";

const CollaboratorsLayout: React.FC = () => {
  const { search, debouncedSearch, onSearchChange, isQueryValid } = useSearchInput({
    debounceMs: 250,
    minLength: 1,
  });

  const {
    collaborators,
    suggestedCollaborators,
    isSuggestedCollaboratorsLoading,
    isCollaboratorsLoading,
    isFetchingNextCollaboratorsPage,
    isFetchingNextSuggestedCollaboratorsPage,
    fetchNextCollaboratorsPage,
    fetchNextSuggestedCollaboratorsPage,
    hasMoreCollaborators,
    hasMoreSuggestedCollaborators,
  } = useCollaboratorService({
    search: debouncedSearch,
    limit: 8,
    searchEnabled: isQueryValid ?? true,
    suggestedEnabled: true,
  });

  // recent ainda mockado por enquanto
  const fetchRecentMock = useCallback(async () => [], []);
  const { recent, loadingRecent } = useProfileCollections({
    fetchRecent: fetchRecentMock
  });

  const { handleAddToEvent, handleViewProfile } = useUserProfileHandling();

  return (
    <PublicLayoutStructure>
      <div className={styles.topGrid}>
        <div className={styles.leftCol}>
          <div className={styles.searchBox}>
            <SearchDynamicInputField
              value={search}
              onChange={onSearchChange}
              placeholder="Buscar usuário por nome ou username..."
            />
          </div>

          <div className={styles.resultsList}>
            <UserProfileList
              actions={{
                onAddToEvent: handleAddToEvent,
                onView: handleViewProfile,
              }}
              users={collaborators}
              skeletonLoadingItems={2}
              loadMore={fetchNextCollaboratorsPage}
              loading={isCollaboratorsLoading}
              hasMore={hasMoreCollaborators}
              isLoadingMore={isFetchingNextCollaboratorsPage}
              virtualize={true}
              height={380}
              itemHeight={96}
              searchInput={debouncedSearch}
            />
          </div>
        </div>

        <aside className={styles.rightCol}>
          <div className={styles.titleContainer}>
            <h3 className={styles.title}>Colaboradores recentes</h3>
          </div>
          <UserProfileList
            actions={{
              onAddToEvent: handleAddToEvent,
              onView: handleViewProfile,
            }}
            users={recent}
            loading={loadingRecent}
            variant="compact"
            virtualize={false} // lista pequena: sem virtual por enquanto
          />
        </aside>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.titleContainer}>
          <h3 className={styles.title}>Pessoas que talvez você conheça</h3>
        </div>
        <UserProfileGrid
          actions={{
            onAddToEvent: handleAddToEvent,
            onView: handleViewProfile,
          }}
          users={suggestedCollaborators}
          loading={isSuggestedCollaboratorsLoading}
          loadMore={fetchNextSuggestedCollaboratorsPage}
          hasMore={hasMoreSuggestedCollaborators}
          isLoadingMore={isFetchingNextSuggestedCollaboratorsPage}
          virtualize={true}
          columnWidth={220}
        />
      </div>
    </PublicLayoutStructure>
  );
};

export default CollaboratorsLayout;