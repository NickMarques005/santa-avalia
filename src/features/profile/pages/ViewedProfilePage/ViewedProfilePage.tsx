import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useEffect } from "react";
import styles from "./ViewedProfilePage.module.scss";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/userProfileNavigation";
import SessionLoader from "@/shared/components/feedback/loader/SessionLoader";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import useViewedProfileRouteParam from "./hooks/useViewedProfileRouteParam";
import useViewedProfileFetcher from "./hooks/useViewedProfileFetcher";
import useViewedProfileActions from "./hooks/useViewedProfileActions";
import NotFoundProfileFallback from "./components/NotFoundProfileFallback";
import ViewedProfileHeader from "./components/ViewedProfileHeader";
import GenericProfileFallback from "./components/GenericProfileFallback";
import ContentContainer from "@/shared/components/layout/ContentContainer";

const ViewedProfilePage: React.FC = () => {
  const { raw, decodedUsername, needsAtPrefix } = useViewedProfileRouteParam();
  const { loading, profileUser, error, notFound } = useViewedProfileFetcher(
    decodedUsername ?? null,
  );
  const { handleAddToEvent } = useViewedProfileActions();
  const { navigateToViewProfile } = useProfileNavigation();
  const { navigateToCollaborators } = useMainNavigation();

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

  return (
    <ContentContainer containerClassName={styles.customContainer}>
      <ViewedProfileHeader
        user={profileUser}
        evaluationsCount={42}
        eventsCount={8}
        reportsCount={3}
        projectsCount={5}
        onInvite={(id) => handleAddToEvent(id)}
        onContact={(email) => console.log("mailto:", email)}
      />
    </ContentContainer>
  );
};

export default ViewedProfilePage;
