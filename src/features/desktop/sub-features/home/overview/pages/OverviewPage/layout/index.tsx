import React from "react";
import styles from "./OverviewLayout.module.scss";
import { FaCalendarPlus, FaClipboardList } from "react-icons/fa6";
import { MdCheckCircle, MdHistory } from "react-icons/md";
import { mockNotifications } from "@/shared/mocks/notificationMockData";
import { mockChecklistTasks } from "@/shared/mocks/checklistMockData";
import { mockActivityFeed } from "@/shared/mocks/activityFeedMockData";

import CurrentEventSection from "../components/_shared/CurrentEventSection";
import OverviewInfoCardSection from "../components/_shared/OverviewInfoCardSection";
import QuickNotificationSection from "../components/_shared/QuickNotificationSection";
import ActivityFeedSection from "../components/_shared/ActivityFeedSection";
import WelComeUserSection from "../components/_shared/WelcomeUserSection";
import ChecklistSection from "../components/_shared/ChecklistSection";
import EvaluationOverviewSection from "../components/evaluator/EventOverviewSection";
import { useUser } from "@/app/contexts/global/user/UserContext";

const OverviewLayout: React.FC = () => {
    const { user } = useUser();

    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <WelComeUserSection userName={user?.name} />
                {/* SEÇÃO 0: Evento Atual */}
                <div className={`${styles.section} ${styles.sectionFull}`} style={{}}>
                    <div className={styles.overviewInfoBox}>
                        <CurrentEventSection
                            eventName="Semana de Engenharia 2025"
                            eventPeriod="22 Mai - 26 Mai"
                            eventStatus="Em andamento"
                            eventImage=""
                        />
                    </div>
                </div>

                {/* SEÇÃO 1: Eventos e Avaliações */}
                <div className={`${styles.section} ${styles.sectionTwoColumns}`} style={{ minHeight: "23rem" }}>
                    <div className={styles.overviewInfoBox}>
                        <OverviewInfoCardSection
                            icon={FaCalendarPlus}
                            title="Meus Próximos Eventos"
                            description="Você tem 2 eventos futuros."
                            details="Próximo: Semana da Engenharia (22 Mai - 26 Mai)"
                            buttonLabel="Ver meus eventos"
                            onButtonClick={() => console.log("Ver eventos")}
                            colorVariant={"red"}
                        />
                    </div>
                    <div className={styles.overviewInfoBox}>
                        <OverviewInfoCardSection
                            icon={MdHistory}
                            title="Eventos Recentes"
                            description="1 evento concluído recentemente."
                            details="Último: Hackathon de Computação"
                            buttonLabel="Ver eventos anteriores"
                            onButtonClick={() => console.log("Eventos anteriores")}
                            colorVariant={"wine"}
                        />
                    </div>
                    <div className={styles.overviewInfoBox}>
                        <OverviewInfoCardSection
                            icon={FaClipboardList}
                            title="Avaliações Pendentes"
                            description="Você tem 3 avaliações pendentes."
                            details="Evento: Semana de Engenharia"
                            buttonLabel="Ir para avaliações"
                            onButtonClick={() => console.log("Avaliações pendentes")}
                            colorVariant={"purple"}
                        />
                    </div>
                    <div className={styles.overviewInfoBox}>
                        <OverviewInfoCardSection
                            icon={MdCheckCircle}
                            title="Avaliações Concluídas"
                            description="Você concluiu 8 avaliações."
                            details="Mais avaliações: Hackathon de Computação"
                            buttonLabel="Ver minhas avaliações"
                            onButtonClick={() => console.log("Minhas avaliações")}
                            colorVariant={"blue"}
                        />
                    </div>
                </div>

                {/* SEÇÃO 2: Event Overview */}
                <div className={`${styles.section} ${styles.sectionFull}`} style={{ height: "24rem" }}>
                    <div className={styles.overviewInfoBox}>
                        <EvaluationOverviewSection/>
                    </div>
                </div>

                {/* SEÇÃO 3: Análise de Avaliações */}
                <div className={`${styles.section} ${styles.sectionWideNarrow}`} style={{ height: "30rem" }}>
                    <div className={styles.overviewInfoBox}>
                        <ChecklistSection tasks={mockChecklistTasks} />
                    </div>
                    <div className={styles.overviewInfoBox}>
                        <QuickNotificationSection notifications={mockNotifications}/>
                    </div>
                </div>

                {/* SEÇÃO 4:  */}
                <div className={`${styles.section} ${styles.sectionFull}`} style={{ height: "20rem" }}>
                    <div className={styles.overviewInfoBox}>
                        <ActivityFeedSection items={mockActivityFeed} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OverviewLayout;
