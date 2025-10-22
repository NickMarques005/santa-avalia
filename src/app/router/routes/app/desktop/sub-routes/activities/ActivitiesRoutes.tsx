import { RouteObject } from "react-router-dom";
import MyActivitiesRoutes from "./my-activities/MyActivitesRoutes";
import TasksRoutes from "./tasks/TasksRoutes";

export const ActivitiesRoutes: RouteObject[] = [
  ...MyActivitiesRoutes,
  ...TasksRoutes,
];