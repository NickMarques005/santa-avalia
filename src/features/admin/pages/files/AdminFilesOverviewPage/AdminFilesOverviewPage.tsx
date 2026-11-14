import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { LuHardDrive } from "react-icons/lu";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import LoadingState from "@/shared/components/feedback/loader/LoadingState";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useStorageFileActions } from "@/features/admin/hooks/useStorageFileActions";
import { refreshStorageOverview, useGetStorageOverview, useScanStorageOrphans } from "@/features/admin/services/operations/adminStorage.api";
import { filesBrowsePath } from "@/features/admin/helpers/fileDisplay";
import StorageHeroCard from "./components/StorageHeroCard/StorageHeroCard";
import StorageDistributionCard from "./components/StorageDistributionCard/StorageDistributionCard";
import LargestFilesCard from "./components/LargestFilesCard/LargestFilesCard";
import FilesTableCard from "./components/FilesTableCard/FilesTableCard";
import styles from "./AdminFilesOverviewPage.module.scss";

// Arquivos → Visão geral: espaço usado, distribuição por área, maiores arquivos e a lista completa.
const AdminFilesOverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { data: overview, isLoading } = useGetStorageOverview();
  // `undefined` enquanto a varredura de órfãos roda (ou se ela falhou): os selos Em uso / Sem uso ficam ocultos.
  const { data: orphans } = useScanStorageOrphans();
  const { openFile: onOpenFile, downloadFiles: onDownloadFiles, deleteFiles: onDeleteFiles, confirmationProps } = useStorageFileActions();
  const unusedKeys = useMemo(() => (orphans ? new Set(orphans.items.map((file) => file.key)) : null), [orphans]);

  const onRefresh = async () => {
    setIsRefreshing(true);
    try {
      queryClient.setQueryData(["admin", "storage", "overview"], await refreshStorageOverview());
    } finally {
      setIsRefreshing(false);
    }
  };
  const onBrowseGroup = (folder: string) => navigate(filesBrowsePath(folder));

  if (isLoading) {
    return (
      <DashboardCardSection>
        <LoadingState icon={<LuHardDrive />} title="Contando os arquivos" description="Somando o espaço que cada área ocupa no armazenamento." />
      </DashboardCardSection>
    );
  }
  if (!overview) return null;

  return (
    <>
    <div className={styles.overview}>
      <StorageHeroCard overview={overview} isRefreshing={isRefreshing} onRefresh={onRefresh} />

      <div className={styles.split}>
        <StorageDistributionCard overview={overview} onBrowseGroup={onBrowseGroup} />
        {overview.largestFiles.length > 0 && (
          <LargestFilesCard files={overview.largestFiles} unusedKeys={unusedKeys} onOpenFile={onOpenFile} onDownloadFiles={onDownloadFiles} onDeleteFiles={onDeleteFiles} />
        )}
      </div>

      <FilesTableCard groups={overview.groups} onOpenFile={onOpenFile} onDownloadFiles={onDownloadFiles} onDeleteFiles={onDeleteFiles} />
    </div>
    <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default AdminFilesOverviewPage;
