import React from "react";
import clsx from "clsx";
import { LuRefreshCw } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import images from "@/shared/utils/ui/images/images";
import {
  formatBytes,
  formatPercent,
  formatTimeAgo,
} from "@/features/admin/helpers/formatOps";
import type { StorageOverview } from "@/features/admin/types/adminOperations.types";
import styles from "./StorageHeroCard.module.scss";
import { TbCloud } from "react-icons/tb";

interface StorageHeroCardProps {
  overview: StorageOverview;
  isRefreshing: boolean;
  onRefresh: () => void;
}

const StorageHeroCard: React.FC<StorageHeroCardProps> = ({
  overview,
  isRefreshing,
  onRefresh,
}) => {
  const illustration = images.admin_images.files_overview_storage_illustration;
  const usedRatio = overview.limitBytes
    ? overview.totalBytes / overview.limitBytes
    : null;

  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden />

      <div className={styles.icon} aria-hidden>
        <TbCloud size={26} />
      </div>

      <div className={styles.text}>
        <span className={styles.label}>Uso do armazenamento</span>
        <strong className={styles.value}>
          {formatBytes(overview.totalBytes)}
        </strong>
        <p className={styles.meta}>
          {usedRatio !== null && (
            <span
              className={clsx(
                usedRatio >= 0.9 && styles.danger,
                usedRatio >= 0.75 && usedRatio < 0.9 && styles.warn,
              )}
            >
              {formatPercent(usedRatio)} da cota de{" "}
              {formatBytes(overview.limitBytes)}
            </span>
          )}
          <span>{overview.totalObjects} arquivo(s)</span>
          <span>contado {formatTimeAgo(overview.generatedAt)}</span>
        </p>
        <Button
          variant="outline"
          scheme="admin"
          size="sm"
          radius="rounded"
          leftIcon={LuRefreshCw}
          loading={isRefreshing}
          loadingText="Contando…"
          onClick={onRefresh}
        >
          Recontar
        </Button>
      </div>

      {illustration && (
        <img src={illustration} alt="" aria-hidden className={styles.illustration} />
      )}
    </section>
  );
};

export default StorageHeroCard;
