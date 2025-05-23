import React from "react";
import { mockEvents, mockEvaluations } from "@/mocks/overviewMockData";
import EventProgressGraphic from "./components/EventProgressGraphic/index";
import styles from "./styles.module.css";

const EventOverviewSection: React.FC = () => {
    // Processamento dos dados dos gráficos
    const chartData = mockEvents.map(event => {
        const pending = mockEvaluations.pending.filter(e => e.eventId === event.id).length;
        const completed = mockEvaluations.completed.filter(e => e.eventId === event.id).length;

        return {
            name: event.name,
            Pendentes: pending,
            Concluídas: completed,
        };
    });

    // Dados gerais
    const totalEvents = mockEvents.length;
    const totalPending = mockEvaluations.pending.length;
    const totalCompleted = mockEvaluations.completed.length;

    return (
        <div className={styles.container}>
            <div style={{ flex: 2 }}>
                <EventProgressGraphic data={chartData} />
            </div>
            <div style={{ flex: 1 }}>
                {
                    // Componente de grafico de avaliações
                }
            </div>
        </div>
    );
};

export default EventOverviewSection;
