import React, { useMemo } from "react";
import type { StorageFileItem, StorageOrphanScan, StorageOverview } from "@/features/admin/types/adminOperations.types";
import StorageHeroCard from "./overview/StorageHeroCard";
import StorageDistributionCard from "./overview/StorageDistributionCard";
import LargestFilesCard from "./overview/LargestFilesCard";
import FilesTableCard from "./overview/FilesTableCard";
import styles from "./FilesOverviewTab.module.scss";

interface FilesOverviewTabProps {
  overview: StorageOverview;
  // `undefined` enquanto a varredura de órfãos roda (ou se ela falhou): os selos Em uso / Sem uso ficam ocultos.
  orphans: StorageOrphanScan | undefined;
  isRefreshing: boolean;
  onRefresh: () => void;
  onOpenFile: (file: StorageFileItem) => void;
  onDownloadFiles: (files: StorageFileItem[]) => void;
  onDeleteFiles: (files: StorageFileItem[], opts?: { onDone?: () => void }) => void;
  onBrowseGroup: (prefix: string) => void;
}

const FilesOverviewTab: React.FC<FilesOverviewTabProps> = ({ overview, orphans, isRefreshing, onRefresh, onOpenFile, onDownloadFiles, onDeleteFiles, onBrowseGroup }) => {
  const unusedKeys = useMemo(() => (orphans ? new Set(orphans.items.map((file) => file.key)) : null), [orphans]);

  return (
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
  );
};

export default FilesOverviewTab;
