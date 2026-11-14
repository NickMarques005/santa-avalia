import React from "react";
import { Outlet, useMatch, useNavigate } from "react-router-dom";
import { LuFileX, LuHardDrive } from "react-icons/lu";
import UnderlineTabsBar from "@/shared/components/navigation/tab/UnderlineTabsBar";
import { AdminFilesPaths, CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import { useGetStorageOverview, useScanStorageOrphans } from "@/features/admin/services/operations/adminStorage.api";
import { formatBytes } from "@/features/admin/helpers/formatOps";
import styles from "./AdminFilesStructure.module.scss";

type FilesSection = (typeof AdminFilesPaths)[keyof typeof AdminFilesPaths];

// Moldura das páginas de Arquivos (Visão geral, Navegar, Sem uso): cabeçalho com os totais, abas e a página da rota.
// Visão geral e órfãos vêm dos mesmos hooks que as páginas usam (o React Query faz uma requisição só).
const AdminFilesStructure: React.FC = () => {
  const navigate = useNavigate();
  const section = useMatch(`${CompleteAdminPaths.FILES}/:section`)?.params.section as FilesSection | undefined;

  const { data: overview, isError } = useGetStorageOverview();
  const { data: orphans } = useScanStorageOrphans();

  return (
    <ScreenFrame withBody={false}>
      <div className={styles.page}>
        <AdminManageHeader
          title="Arquivos"
          subtitle="Veja quanto espaço o app usa, navegue pelos arquivos e limpe o que não é mais necessário"
          icon={LuHardDrive}
          stats={[
            {
              key: "unused",
              icon: LuFileX,
              value: orphans?.totalObjects ?? "—",
              label: "Arquivos sem uso",
              tone: "warning",
            },
            {
              key: "size",
              icon: LuHardDrive,
              value: formatBytes(overview?.totalBytes ?? 0),
              label: "Armazenado",
            },
          ]}
        />

        <div className={styles.content}>
          <UnderlineTabsBar<FilesSection>
            ariaLabel="Seções de arquivos"
            tabs={[
              { value: AdminFilesPaths.OVERVIEW, label: "Visão geral" },
              { value: AdminFilesPaths.BROWSE, label: "Navegar" },
              {
                value: AdminFilesPaths.ORPHANS,
                label: "Arquivos sem uso",
                count: orphans?.totalObjects || undefined,
              },
            ]}
            activeTab={section ?? AdminFilesPaths.OVERVIEW}
            onTabChange={(next) => navigate(`${CompleteAdminPaths.FILES}/${next}`)}
          />

          {isError && (
            <div className={styles.notice}>
              Não foi possível ler o armazenamento. Confira a conexão com o R2 na página Sistema.
            </div>
          )}

          <Outlet />
        </div>
      </div>
    </ScreenFrame>
  );
};

export default AdminFilesStructure;
