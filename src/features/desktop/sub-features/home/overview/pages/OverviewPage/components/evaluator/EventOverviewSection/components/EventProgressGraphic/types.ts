export type ChartData = {
    name: string;
    Pendentes: number;
    Concluídas: number;
};

export type EventProgressGraphicProps = {
    data: ChartData[];
};
