import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useEffect, useState } from "react";
import styles from "./ViewedProfilePage.module.scss";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/useProfileNavigation";
import SessionLoader from "@/shared/components/feedback/loader/SessionLoader";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import useViewedProfileRouteParam from "./hooks/useViewedProfileRouteParam";
import useViewedProfileFetcher from "./hooks/useViewedProfileFetcher";
import NotFoundProfileFallback from "./components/NotFoundProfileFallback";
import ViewedProfileHeader from "./components/ViewedProfileHeader";
import GenericProfileFallback from "./components/GenericProfileFallback";
import ProfileStatsGrid from "./components/ProfileStatsGrid";
import ProfileEventsSection from "./components/ProfileEventsSection";
import ProfileAboutSection from "./components/ProfileAboutSection";
import ProfileMilestonesSection from "./components/ProfileMilestonesSection";
import PrivateProfileNotice from "./components/PrivateProfileNotice";
import { isRestrictedProfile } from "@/features/profile/types/profile.types";
import { normalizeProfileAbout } from "@/features/profile/helpers/profile.normalizers";
import ContentContainer from "@/shared/components/layout/ContentContainer";
import { useUser } from "@/app/contexts/global/user/UserContext";
import AddUserToEventFloatingPanel from "@/features/events/components/AddUserToEventFloatingPanel";
import type { AppUser } from "@/features/user/types/user.types";

const ViewedProfilePage: React.FC = () => {
  const { raw, decodedUsername, needsAtPrefix } = useViewedProfileRouteParam();
  const { loading, profileUser, error, notFound } = useViewedProfileFetcher(
    decodedUsername ?? null,
  );
  const { navigateToViewProfile } = useProfileNavigation();
  const { navigateToCollaborators } = useMainNavigation();
  const { user: viewer } = useUser();
  const [addToEventTarget, setAddToEventTarget] = useState<AppUser | null>(null);

  useEffect(() => {
    if (raw && needsAtPrefix) {
      navigateToViewProfile(raw, { replace: true });
    }
  }, [raw, needsAtPrefix, navigateToViewProfile]);

  if (!raw && !decodedUsername) {
    return (
      <section className={styles.wrapper}>
        <div className={styles.notFound}>
          <div className={styles.notFoundInfo}>
            <h2>Usuário não especificado</h2>
            <p>Informe um usuário ou volte para busca.</p>
          </div>
          <Button onClick={() => navigateToCollaborators()}>
            {"Voltar para busca"}
          </Button>
        </div>
      </section>
    );
  }

  if (loading) {
    return <SessionLoader showMessage={false} />;
  }

  if (notFound) {
    return <NotFoundProfileFallback username={raw} />;
  }

  if (error) {
    return <GenericProfileFallback message={error} />;
  }

  if (!profileUser) return null;

  // id e role só vêm no perfil completo de quem está logado; o servidor valida a elegibilidade por evento.
  const canAddToEvent =
    !!viewer && !profileUser.isOwner && !!profileUser.id && !!profileUser.role;
  const handleAddToEvent = () =>
    setAddToEventTarget({
      id: profileUser.id!,
      name: profileUser.name,
      username: profileUser.username,
      avatar: profileUser.avatar ?? undefined,
      role: profileUser.role!,
    });

  return (
    <ContentContainer containerClassName={styles.customContainer}>
      <ViewedProfileHeader
        profile={profileUser}
        onAddToEvent={canAddToEvent ? handleAddToEvent : undefined}
      />
      <div className={styles.sections}>
        {isRestrictedProfile(profileUser) ? (
          <PrivateProfileNotice />
        ) : (
          <>
            <ProfileAboutSection
              username={profileUser.username}
              about={normalizeProfileAbout(profileUser.about)}
              isOwner={profileUser.isOwner}
            />
            <ProfileStatsGrid username={profileUser.username} />
            <ProfileEventsSection username={profileUser.username} isOwner={profileUser.isOwner} />
            <ProfileMilestonesSection username={profileUser.username} />
          </>
        )}
      </div>
      <AddUserToEventFloatingPanel
        user={addToEventTarget}
        onClose={() => setAddToEventTarget(null)}
      />
    </ContentContainer>
  );
};

export default ViewedProfilePage;
