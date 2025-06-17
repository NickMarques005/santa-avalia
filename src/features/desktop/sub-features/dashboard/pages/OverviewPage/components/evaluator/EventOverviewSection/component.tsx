import React from "react";
import { mockEvents, mockEvaluations } from "@/shared/mocks/overviewMockData";

import styles from "./EventOverviewSection.module.scss";
import { DefaultPieChart } from "@/shared/components/graphics/DefaultPieChart";
import { EventProgressGraphic } from "./components/EventProgressGraphic";

const EvaluationOverviewSection: React.FC = () => {
    // Processamento dos dados dos gráficos
    const chartData = mockEvents.map(event => {
        const pending = mockEvaluations.filter(e => e.eventId === event._id && e.status === "pending").length;
        const completed = mockEvaluations.filter(e => e.eventId === event._id && e.status === "completed").length;

        return {
            name: event.name,
            Pendentes: pending,
            Concluídas: completed,
        };
    });

    // Dados gerais
    const totalPending = mockEvaluations.filter(e => e.status === "pending").length;
    const totalCompleted = mockEvaluations.filter(e => e.status === "completed").length;

    return (
        <div className={styles.container}>
            <div style={{ width: "60%" }}>
                <EventProgressGraphic data={chartData} />
            </div>
            <div style={{ flex: 1 }}>
                <DefaultPieChart
                    title="Status das Avaliações"
                    data={[
                        { name: "Pendentes", value: totalPending },
                        { name: "Concluídas", value: totalCompleted },
                    ]}
                    colors={["#d9515c", "#631d1d"]}
                />
            </div>
        </div>
    );
};

export default EvaluationOverviewSection;
