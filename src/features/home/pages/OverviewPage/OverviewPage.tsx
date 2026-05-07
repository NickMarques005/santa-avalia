import React from "react";
import styles from "./OverviewPage.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import WelcomeUserSection from "./components/sections/WelcomeUserSection";
import CurrentEventSection from "./components/sections/CurrentEventSection";
import StatsCardSection from "./components/sections/StatsCardSection";
import EventWrapperSection from "./components/wrappers/EventOverviewWrapperSection";
import EvaluationOverviewWrapperSection from "./components/wrappers/EvaluationOverviewWrapperSection";
import ActivityEngagementWrapperSection from "./components/wrappers/ActivityEngagementWrapperSection";
import { mockCurrentEvents } from "@/shared/mocks/overviewCurrentEventsMock";

const OverviewPage: React.FC = () => {
    const { user } = useUser();

    const isAdminOrManager =
        user?.role === "administrador" || user?.role === "gerente";

    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <WelcomeUserSection userName={user?.name} />
                <CurrentEventSection events={mockCurrentEvents} />
                <StatsCardSection />

                {isAdminOrManager && (
                    <>
                        <EventWrapperSection />
                        <EvaluationOverviewWrapperSection />
                    </>
                )}

                <ActivityEngagementWrapperSection />

            </div>
        </section>
    );
};

export default OverviewPage;