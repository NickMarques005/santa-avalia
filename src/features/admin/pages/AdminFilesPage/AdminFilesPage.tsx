import React, { useState } from "react";
import clsx from "clsx";
import { LuFileX, LuHardDrive } from "react-icons/lu";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import { refreshStorageOverview, useGetStorageOverview, useScanStorageOrphans } from "@/features/admin/services/operations/adminStorage.api";
import { formatBytes } from "@/features/admin/helpers/formatOps";
import { useQueryClient } from "@tanstack/react-query";
import FilesOverviewTab from "./components/FilesOverviewTab";
import FilesBrowserTab from "./components/FilesBrowserTab";
import FilesOrphansTab from "./components/FilesOrphansTab";
import { useStorageFileActions } from "./hooks/useStorageFileActions";
import styles from "../_shared/AdminOpsPage.module.scss";

type FilesTab = "overview" | "browse" | "orphans";

const TABS: { key: FilesTab; label: string }[] = [
  { key: "overview", label: "Visão geral" },
  { key: "browse", label: "Navegar" },
  { key: "orphans", label: "Arquivos sem uso" },
];

const AdminFilesPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<FilesTab>("overview");
  const [prefix, setPrefix] = useState("santaavalia/");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { data: overview, isLoading, isError } = useGetStorageOverview();
  const { data: orphans } = useScanStorageOrphans();
  const { openFile, downloadFiles, deleteFiles, confirmationProps, isDeleting } = useStorageFileActions();

  const refresh = async () => {
    setIsRefreshing(true);
    try {
      queryClient.setQueryData(["admin", "storage", "overview"], await refreshStorageOverview());
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <>
      <ScreenFrame withBody={false}>
        <div className={styles.page}>
          <AdminManageHeader
            title="Arquivos"
            subtitle="Veja quanto espaço o app usa, navegue pelos arquivos e limpe o que não é mais necessário"
            icon={LuHardDrive}
            stats={[
              { key: "unused", icon: LuFileX, value: orphans?.totalObjects ?? "—", label: "Arquivos sem uso", tone: "warning" },
              { key: "size", icon: LuHardDrive, value: formatBytes(overview?.totalBytes ?? 0), label: "Armazenado" },
            ]}
          />

          <div className={styles.content}>
            <div className={styles.tabs} role="tablist">
              {TABS.map(({ key, label }) => (
                <button key={key} type="button" role="tab" aria-selected={tab === key} className={clsx(styles.tab, tab === key && styles.tabActive)} onClick={() => setTab(key)}>
                  {label}
                  {key === "orphans" && orphans && orphans.totalObjects > 0 && <span className={styles.tabBadge}>{orphans.totalObjects}</span>}
                </button>
              ))}
            </div>

            {isError && <div className={styles.notice}>Não foi possível ler o armazenamento. Confira a conexão com o R2 na página Sistema.</div>}
            {isLoading && <div className={styles.card}>Contando os arquivos…</div>}

            {tab === "overview" && overview && (
              <FilesOverviewTab
                overview={overview}
                orphans={orphans}
                isRefreshing={isRefreshing}
                onRefresh={refresh}
                onOpenFile={openFile}
                onDownloadFiles={downloadFiles}
                onDeleteFiles={deleteFiles}
                onBrowseGroup={(groupPrefix) => {
                  setPrefix(groupPrefix);
                  setTab("browse");
                }}
              />
            )}
            {tab === "browse" && <FilesBrowserTab prefix={prefix} onPrefixChange={setPrefix} onOpenFile={openFile} onDownloadFiles={downloadFiles} onDeleteFiles={deleteFiles} />}
            {tab === "orphans" && <FilesOrphansTab onOpenFile={openFile} onDeleteFiles={deleteFiles} isDeleting={isDeleting} />}
          </div>
        </div>
      </ScreenFrame>
      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default AdminFilesPage;
