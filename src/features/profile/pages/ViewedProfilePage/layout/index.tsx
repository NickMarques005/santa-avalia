import React, { useEffect } from "react";
import styles from "./ViewedProfileLayout.module.scss";
import useViewedProfileActions from "../hooks/useViewedProfileActions";
import useViewedProfileFetcher from "../hooks/useViewedProfileFetcher";
import useViewedProfileRouteParam from "../hooks/useViewedProfileRouteParam";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/userProfileNavigation";
import SessionLoader from "@/shared/components/loader/SessionLoader";
import ViewedProfileHeader from "../components/ViewedProfileHeader";
import NotFoundProfileFallback from "../components/NotFoundProfileFallback";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";

const ViewedProfileLayout: React.FC = () => {
    const { raw, decodedUsername, needsAtPrefix } = useViewedProfileRouteParam(); // raw pode ser "@carla" ou "carla"
    const { loading, profileUser, error, notFound } = useViewedProfileFetcher(decodedUsername ?? null);
    const { handleAddToEvent } = useViewedProfileActions();
    const { navigateToViewProfile, goToSearch } = useProfileNavigation();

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
                    <SecondaryButton
                        variant={"simple"}
                        text={"Voltar para busca"}
                        onClick={() => goToSearch({ replace: true })}
                    />
                </div>
            </section>
        );
    }

    if (loading) {
        return (
            <SessionLoader showMessage={false} />
        );
    }

    if (error) {
        return (
            <div className={styles.error}>Ocorreu um erro: {error}</div>
        );
    }

    if (notFound) {
        return (
            <NotFoundProfileFallback username={raw} />
        );
    }

    if (!profileUser) return null;

    return (
        <>
            <ViewedProfileHeader
                user={profileUser}
                evaluationsCount={42}
                eventsCount={8}
                reportsCount={3}
                projectsCount={5}
                onInvite={(id) => handleAddToEvent(id)}
                onContact={(email) => console.log("mailto:", email)}
            />
            <>
            </>
        </>
    );
};

export default ViewedProfileLayout;