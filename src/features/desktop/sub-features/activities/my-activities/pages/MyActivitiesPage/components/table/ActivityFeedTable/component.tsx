import React from "react";
import styles from "./ActivityFeedTable.module.scss";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import { ActivityFeedTableProps } from "./types";
import { FeedActivity } from "@/shared/types/features/activity/activity.types";

const ActivityFeedTable: React.FC<ActivityFeedTableProps> = ({
  columns,
  fetchRows,
  query,
  height = 560,
  initialPageSize = 10,
  pageSizeOptions = [10, 25, 50],
  onRowClick,
}) => {
  return (
    <section className={styles.tableWrapper}>
      <MuiBaseTable<FeedActivity>
        columns={columns}
        fetchRows={(params) => fetchRows({ ...params, query: query })}
        initialPageSize={initialPageSize}
        pageSizeOptions={pageSizeOptions}
        onRowClick={onRowClick}
        height={height}
      />
    </section>
  );
};

export default ActivityFeedTable;