import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { FeedActivity } from "@/shared/types/features/activity/activity.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./ActivityFeedTableColumns.module.scss";
import { activityEntityIconMap } from "@/shared/constants/component/activity.map.icons";

export const getActivityFeedColumns = (): GridColDef<FeedActivity>[] => {
  const cols: GridColDef<FeedActivity>[] = [
    {
      field: "message",
      headerName: "Ação",
      flex: 1,
      minWidth: 360,
      renderCell: (params: GridRenderCellParams<FeedActivity, string>) => {
        const row = params.row;
        const entity = row.entity;
        const iconInfo = activityEntityIconMap[entity?.type] ?? { name: "FaBell", bgClass: "bgDefault" };

        return (
          <div className={styles.cellRoot} role="group" aria-label="atividade">
            <div className={`${styles.iconWrap} ${styles[iconInfo.bgClass]}`} aria-hidden>
              <BaseIcon name={iconInfo.name} size={18} color="#ffffff" />
            </div>

            <div className={styles.messageWrap}>
              <div className={styles.messageTitle} title={row.message}>
                {row.message}
              </div>
            </div>
          </div>
        );
      },
    },

    {
      field: "createdAt",
      headerName: "Data",
      width: 180,
      renderCell: (params: GridRenderCellParams<FeedActivity, string>) => (
        <div className={styles.dateCell}>{formatRelativeTimeFromNow(params.value ?? "")}</div>
      ),
      sortable: true,
    },
  ];

  return cols;
};