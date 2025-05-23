import React from "react";
import styles from "./overview.module.css";
import CurrentEventSection from "./components/CurrentEventSection";
import WelcomeUserSection from "./components/WelcomeUserSection";
import OverviewInfoCardSection from "./components/OverviewInfoCardSection";
import { FaCalendarPlus, FaClipboardList } from "react-icons/fa6";
import { MdCheckCircle, MdHistory } from "react-icons/md";
import { useUser } from "@/providers/user/UserProvider";
import EventOverviewSection from "./components/EventOverviewSection/index";

const OverviewLayout: React.FC = () => {
    const { user } = useUser();

    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <WelcomeUserSection userName={user?.name} />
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
                        <EventOverviewSection/>
                    </div>
                </div>

                {/* SEÇÃO 3: Análise de Avaliações */}
                <div className={`${styles.section} ${styles.sectionWideNarrow}`} style={{ height: "30rem" }}>
                    <div className={styles.overviewInfoBox}>
                        
                    </div>
                    <div className={styles.overviewInfoBox}>

                        {/* Notificações, alertas ou informações rápidas */}
                    </div>
                </div>

                {/* SEÇÃO 4: Informações Finais */}
                <div className={`${styles.section} ${styles.sectionFull}`} style={{ height: "12rem" }}>
                    <div className={styles.overviewInfoBox}>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default OverviewLayout;
