import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./ActivityFeedTableColumns.module.scss";
import {
  activityEntityIconMap,
  ActivityIconInfo,
} from "@/shared/constants/component/activity.map.icons";
import { FaBell } from "react-icons/fa6";
import { Activity } from "@/shared/types/features/activity/activity.types";

export const getActivityFeedColumns = (): GridColDef<Activity>[] => {
  const cols: GridColDef<Activity>[] = [
    {
      field: "message",
      headerName: "Ação",
      flex: 1,
      minWidth: 360,
      renderCell: (params: GridRenderCellParams<Activity, string>) => {
        const row = params.row;
        const entity = row.entity;
        const iconInfo: ActivityIconInfo = activityEntityIconMap[
          entity?.type
        ] ?? {
          icon: FaBell,
          bgClass: "bgDefault",
        };

        return (
          <div className={styles.cellRoot} role="group" aria-label="atividade">
            <div
              className={`${styles.iconWrap} ${styles[iconInfo.bgClass]}`}
              aria-hidden
            >
              {iconInfo.icon && <iconInfo.icon size={18} color="#ffffff" />}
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
      renderCell: (params: GridRenderCellParams<Activity, string>) => (
        <div className={styles.dateCell}>
          {formatRelativeTimeFromNow(params.value ?? "")}
        </div>
      ),
      sortable: true,
    },
  ];
  return cols;
};
