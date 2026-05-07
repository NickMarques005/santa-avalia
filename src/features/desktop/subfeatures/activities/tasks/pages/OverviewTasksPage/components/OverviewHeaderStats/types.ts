export interface OverviewHeaderStatsProps {
  stats: {
    pending: number;
    critical: number;
    dueToday: number;
    completionRate: number;
    newTasks: number;
  };
};