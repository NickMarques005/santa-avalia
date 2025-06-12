import { BarConfig, DefaultStackedBarChart } from "@/shared/components/graphics/DefaultStackedBarChart/index";
import React from "react";

type ChartData = {
    name: string;
    Pendentes: number;
    Concluídas: number;
};

type EventProgressGraphicProps = {
    data: ChartData[];
};

const EventProgressGraphic: React.FC<EventProgressGraphicProps> = ({ data }: EventProgressGraphicProps) => {
    const bars: BarConfig[] = [
        {
            dataKey: "Pendentes",
            label: "Pendentes",
            gradientColors: ["#b05356", "#b05356"], // vermelho degrade
        },
        {
            dataKey: "Concluídas",
            label: "Concluídas",
            gradientColors: ["#d95977", "#db5656"], // cinza degrade
        },
    ];

    return (
        <DefaultStackedBarChart
            title="Progresso das Avaliações"
            data={data}
            bars={bars}
            xAxisDataKey="name"
        />
    );
};

export default EventProgressGraphic;
