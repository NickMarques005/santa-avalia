import React, { useCallback, useMemo } from "react";
import styles from "./CollaboratorsPage.module.scss";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useCollaboratorService } from "@/shared/hooks/api/user/useCollaboratorsService";
import useUserProfileHandling from "./hooks/useUserProfileHandling";
import UserProfileGrid from "./components/UserProfileGrid";
import SearchContentBalloon from "@/shared/components/overlay/balloon/SearchContentBalloon";
import UserProfileCard from "@/shared/components/display/card/user/UserProfileCard";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import SkeletonProfileCard from "@/shared/components/feedback/skeleton/card/SkeletonProfileCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FiSearch, FiUsers } from "react-icons/fi";
import type { AppUser } from "@/shared/types/user/user.types";
import HeaderCollaboratorsContainer from "./components/HeaderCollaboatorsContainer";
import MidSection from "../../../../shared/components/composition/section/MidSection";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider";
import UserProfileSliderCard from "@/shared/components/display/card/user/UserProfileSliderCard";
import SkeletonSliderCard from "@/shared/components/feedback/skeleton/card/SkeletonSliderCard";
import ContentContainer from "@/shared/components/layout/ContentContainer";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import UserProfileList from "./components/UserProfileList";

// Mock de colaboradores recentes
const mockRecentCollaborators: AppUser[] = [
  {
    id: "1",
    username: "joaosilva",
    email: "joao.silva@example.com",
    name: "João Silva",
    avatar: "https://i.pravatar.cc/300?img=12",
    role: "administrador",
    recentEvents: ["Tech Summit 2024", "Workshop React"],
  },
  {
    id: "2",
    username: "mariacosta",
    email: "maria.costa@example.com",
    name: "Maria Costa",
    avatar: "https://i.pravatar.cc/300?img=5",
    role: "gerente",
    recentEvents: ["Design Sprint", "UX Conference"],
  },
  {
    id: "3",
    username: "pedrosantos",
    email: "pedro.santos@example.com",
    name: "Pedro Santos",
    role: "avaliador",
    recentEvents: ["Code Review Session"],
  },
  {
    id: "4",
    username: "anaoliveira",
    email: "ana.oliveira@example.com",
    name: "Ana Oliveira",
    avatar: "https://i.pravatar.cc/300?img=9",
    role: "administrador",
    recentEvents: ["DevOps Meetup", "Cloud Workshop"],
  },
  {
    id: "5",
    username: "carlosferreira",
    email: "carlos.ferreira@example.com",
    name: "Carlos Ferreira",
    avatar: "https://i.pravatar.cc/300?img=33",
    role: "gerente",
    recentEvents: ["Agile Training"],
  },
];

const CollaboratorsPage: React.FC = () => {
  const { isMobileDown } = useResponsive();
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

  const { handleAddToEvent, handleViewProfile } = useUserProfileHandling();

  // Simula loading inicial para o slider
  const [isLoadingRecent, setIsLoadingRecent] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoadingRecent(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Fallbacks para o balloon de busca
  const renderEmptyState = useCallback(() => {
    if (debouncedSearch === "") {
      return (
        <EmptyStateFallback
          size="medium"
          title="Procure por pessoas"
          description="Digite um nome, usuário ou e-mail para encontrar usuários."
          icon={<FiUsers />}
        />
      );
    }
    return (
      <EmptyStateFallback
        size="medium"
        title="Nenhum resultado"
        description="Não encontramos usuários com esses critérios. Tente outro termo ou remova filtros."
        icon={<FiSearch />}
      />
    );
  }, [debouncedSearch]);

  const renderLoadingState = useCallback(
    () => (
      <SkeletonCardList
        rowSpacing="8px"
        items={3}
        SkeletonComponent={
          <SkeletonProfileCard
            variant="horizontal"
            avatarSize="54px"
            cardHeight="96px"
          />
        }
      />
    ),
    []
  );

  const renderSearchItem = useCallback(
    (user: AppUser) => (
      <UserProfileCard
        key={user.id}
        user={user}
        variant="list"
        onView={() => handleViewProfile(user.id, user.username)}
        onAddToEvent={() => handleAddToEvent(user.id)}
      />
    ),
    [handleViewProfile, handleAddToEvent]
  );

  const renderPaginatedSkeleton = useCallback(
    (index: number) => (
      <SkeletonProfileCard
        key={`skeleton-${index}`}
        variant="horizontal"
        avatarSize="54px"
        cardHeight="96px"
      />
    ),
    []
  );

  // Componente de loading para o slider com animação
  const sliderLoadingComponent = useMemo(
    () => (
      <div style={{ display: "flex", gap: "16px" }}>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            style={{
              width: "240px",
              minWidth: "240px",
              animation: `fadeIn 0.3s ease-in-out ${i * 0.1}s both`
            }}
          >
            <SkeletonSliderCard />
          </div>
        ))}
      </div>
    ),
    []
  );

  // Componente vazio para o slider
  const sliderEmptyComponent = useMemo(
    () => (
      <EmptyStateFallback
        size="medium"
        title="Nenhum colaborador recente"
        description="Você ainda não interagiu com nenhum colaborador."
        icon={<FiUsers />}
      />
    ),
    []
  );

  return (
    <ContentContainer className={styles.customContent} containerClassName={styles.customContainer}>
        <HeaderCollaboratorsContainer
          title="Colaboradores"
          description="Encontre e conecte-se com outros colaboradores"
          rightContent={
            <SearchContentBalloon
              triggerButton={
                <SearchDynamicInputField
                  value={search}
                  onChange={onSearchChange}
                  placeholder="Buscar usuários..."
                />
              }
              items={collaborators}
              loading={isCollaboratorsLoading}
              isEmpty={collaborators.length === 0}
              height={400}
              width={520}
              itemHeight={96}
              virtualize={true}
              loadMore={fetchNextCollaboratorsPage}
              hasMore={hasMoreCollaborators}
              isLoadingMore={isFetchingNextCollaboratorsPage}
              renderItem={renderSearchItem}
              renderEmptyState={renderEmptyState}
              renderLoadingState={renderLoadingState}
              renderPaginatedSkeleton={renderPaginatedSkeleton}
              placement="bottom-end"
              offsetDistance={8}
              variant="light"
              ariaLabel="Resultados da busca de colaboradores"
            />
          }
        />

        <MidSection title="Colaboradores recentes" variant="default">
          <CustomAnimatedSlider
            items={mockRecentCollaborators}
            renderItem={(user: AppUser) => (
              <UserProfileSliderCard
                user={user}
                onView={handleViewProfile}
                onAddToEvent={handleAddToEvent}
              />
            )}
            loading={isLoadingRecent}
            loadingComponent={sliderLoadingComponent}
            emptyComponent={sliderEmptyComponent}
            itemWidth={240}
            loadThrottleMs={2110}
            gap={16}
            showArrows={true}
            autoPlay={false}
          />
        </MidSection>

        <MidSection
          title={"Colaboradores que talvez você conheça"}
          variant={"default"}
          className={styles.bottomSection}
        >
          {
            !isMobileDown ?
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
                columnWidth={180}
              />
              :
              <UserProfileList
                actions={{
                  onAddToEvent: handleAddToEvent,
                  onView: handleViewProfile,
                }}
                users={suggestedCollaborators}
                loading={isSuggestedCollaboratorsLoading}
                loadMore={fetchNextSuggestedCollaboratorsPage}
                hasMore={hasMoreSuggestedCollaborators}
                isLoadingMore={isFetchingNextSuggestedCollaboratorsPage}
                virtualize={false}
              />
          }
        </MidSection>
    </ContentContainer>
  );
};

export default CollaboratorsPage;