import React from "react";
import styles from "./OverviewTasksPage.module.scss";
import { mockDashboardTasks } from "@/shared/mocks/dashboardTaskMockData";
import { mockPendingTasks } from "@/shared/mocks/pendingTasksMockData";
import RecommendationsList from "./components/RecommendationsList";
import SmallKpiCard from "./components/SmallKpiCard";
import DashboardCardStat from "./components/DashboardCardStat";
import PendingTaskList from "./components/PendingTasksList";
import { MdTaskAlt } from "react-icons/md";
import { FaChartLine, FaTriangleExclamation } from "react-icons/fa6";
import { PiSparkleFill } from "react-icons/pi";

const OverviewTasksPage: React.FC = () => {
  const dashboardTasks = mockDashboardTasks;
  const pendingTasks = mockPendingTasks;
  return (
    <div className={styles.view}>
      <section className={styles.dashboardContainer}>
        <div className={styles.leftColumn}>
          <div className={styles.bigCard}>
            <div className={styles.headerRow}>
              <div>
                <h3 className={styles.bigCardTitle}>Minha Lista de tarefas</h3>
                <p className={styles.bigCardSubtitle}>
                  Painel com indicadores principais e próximas ações
                  recomendadas.
                </p>
              </div>
              <div className={styles.smallBadge}>
                <MdTaskAlt size={18} color="currentColor" />
              </div>
            </div>

            <div className={styles.kpisRow}>
              <SmallKpiCard
                label="Tarefas pendentes"
                value={dashboardTasks.pending}
                note="Geral"
              />
              <SmallKpiCard
                label="Críticas"
                value={dashboardTasks.critical}
                note="Atenção"
              />
              <SmallKpiCard
                label="Vencendo hoje"
                value={dashboardTasks.dueToday}
                note="Hoje"
              />
            </div>

            <div className={styles.recsSection}>
              <div className={styles.recsHeader}>
                <h4 className={styles.recsTitle}>Próximas ações</h4>
                <div className={styles.recsMeta}>
                  {dashboardTasks.recommendations.length} itens
                </div>
              </div>

              <RecommendationsList items={dashboardTasks.recommendations} />
            </div>
          </div>
        </div>

        <aside className={styles.rightColumn}>
          <DashboardCardStat
            title="Taxa de conclusão"
            value={`${dashboardTasks.completionRate}%`}
            note="Última semana"
            variant="red"
            icon={FaChartLine}
          />

          <DashboardCardStat
            title="Novas tarefas"
            value={`${dashboardTasks.newTasks}`}
            note="Últimos 7 dias"
            variant="wine"
            icon={PiSparkleFill}
          />

          <DashboardCardStat
            title="Críticas"
            value={`${dashboardTasks.critical}`}
            note="Prioridade alta"
            variant="purple"
            icon={FaTriangleExclamation}
          />
        </aside>
      </section>

      <section className={styles.pendingSection}>
        <div className={styles.pendingHeader}>
          <h3>Urgentes — próximas</h3>
          <div className={styles.pendingMeta}>{pendingTasks.length} itens</div>
        </div>

        <PendingTaskList tasks={pendingTasks} />
      </section>
    </div>
  );
};

export default OverviewTasksPage;
