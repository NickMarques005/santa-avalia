import React from "react";
import { Outlet, useMatch, useNavigate } from "react-router-dom";
import { LuActivity, LuListChecks, LuServer } from "react-icons/lu";
import UnderlineTabsBar from "@/shared/components/navigation/tab/UnderlineTabsBar";
import { AdminSystemPaths, CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import { useGetSystemHealth } from "@/features/admin/services/operations/adminSystem.api";
import { sumQueues } from "@/features/admin/helpers/systemQueues";
import styles from "./AdminSystemStructure.module.scss";

type SystemSection = (typeof AdminSystemPaths)[keyof typeof AdminSystemPaths];

// Moldura das páginas de Sistema (Saúde, Logs): cabeçalho com os indicadores, abas e a página da rota.
// A saúde vem do mesmo hook que a página de Saúde usa (o React Query faz uma requisição só).
const AdminSystemStructure: React.FC = () => {
  const navigate = useNavigate();
  const section = useMatch(`${CompleteAdminPaths.SYSTEM}/:section`)?.params.section as SystemSection | undefined;

  const health = useGetSystemHealth().data?.data;
  const errors24h = health?.errors24h ?? 0;
  const failedJobs = sumQueues(health?.queues ?? []).failed;

  return (
    <ScreenFrame withBody={false}>
      <div className={styles.page}>
        <AdminManageHeader
          title="Sistema"
          subtitle="Saúde dos serviços, filas de tarefas, uso de recursos do servidor e logs dos últimos 7 dias"
          icon={LuServer}
          stats={[
            {
              key: "errors",
              icon: LuActivity,
              value: errors24h,
              label: "Erros (24 h)",
              tone: errors24h > 0 ? "danger" : "default",
            },
            {
              key: "failed",
              icon: LuListChecks,
              value: failedJobs,
              label: "Tarefas com falha",
              tone: failedJobs > 0 ? "warning" : "default",
            },
          ]}
        />

        <div className={styles.content}>
          <UnderlineTabsBar<SystemSection>
            ariaLabel="Seções do sistema"
            tabs={[
              { value: AdminSystemPaths.HEALTH, label: "Saúde" },
              { value: AdminSystemPaths.LOGS, label: "Logs", count: errors24h > 0 ? errors24h : undefined },
            ]}
            activeTab={section ?? AdminSystemPaths.HEALTH}
            onTabChange={(next) => navigate(`${CompleteAdminPaths.SYSTEM}/${next}`)}
          />
          <Outlet />
        </div>
      </div>
    </ScreenFrame>
  );
};

export default AdminSystemStructure;
