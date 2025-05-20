import React from "react";
import styles from "./overview.module.css";

const OverviewLayout: React.FC = () => {
    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>

                {/* SEÇÃO 1: Eventos e prazos */}
                <div className={styles.overviewInfoSection}>
                    <div className={styles.overviewInfoBox}>
                        <h3>Próximo Evento</h3>
                        <p>Nome: Semana de Engenharia</p>
                        <p>Data: 03/05/2025 às 14h</p>
                        <button>Ver Evento</button>
                    </div>
                    <div className={styles.overviewInfoBox} style={{ width: "100%" }}>
                        <h3>Eventos Pendentes</h3>
                        <p>Você tem 2 eventos aguardando avaliação</p>
                        <button>Ir para Avaliações</button>
                    </div>
                    <div className={styles.overviewInfoBox} style={{ width: "60%" }}>
                        <h3>Resumo Geral</h3>
                        <ul>
                            <li>Eventos Participando: 4</li>
                            <li>Avaliações Pendentes: 7</li>
                            <li>Avaliações Concluídas: 12</li>
                        </ul>
                    </div>
                </div>

                {/* SEÇÃO 2: Análise de Avaliações */}
                <div className={styles.evaluationAnalysisSection}>
                    <div className={styles.overviewInfoBox}>
                        <h3>Progresso das Avaliações</h3>
                        <p>Gráfico ou barra de progresso aqui</p>
                    </div>
                    <div className={styles.overviewInfoColumnContainer}>
                        <div className={styles.overviewInfoBox}>
                            <h3>Avaliações Recentes</h3>
                            <ul>
                                <li>Projeto A - Evento X - Nota: 8.5</li>
                                <li>Projeto B - Evento Y - Nota: 9.0</li>
                            </ul>
                        </div>
                        <div className={styles.overviewInfoBox}>
                            <h3>Eventos Finalizados</h3>
                            <ul>
                                <li>Evento X - Finalizado em 20/04</li>
                                <li>Evento Y - Finalizado em 15/04</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* SEÇÃO 3: Avisos ou Atalhos */}
                <div className={styles.eventInfoSection}>
                    <div className={styles.overviewInfoBox}>
                        <h3>Avisos Importantes</h3>
                        <ul>
                            <li>Avaliações devem ser concluídas até 02/05</li>
                            <li>Nova versão do sistema disponível</li>
                        </ul>
                    </div>
                    <div className={styles.overviewInfoBox}>
                        <h3>Acesso Rápido</h3>
                        <div className={styles.quickLinks}>
                            <button>Minhas Avaliações</button>
                            <button>Meus Eventos</button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default OverviewLayout;