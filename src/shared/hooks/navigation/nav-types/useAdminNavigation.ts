import {
  AdminPaths,
  CompleteAdminPaths,
  AdminManageUserPaths,
  CompleteAdminManageUserPaths,
  AdminManageReportPaths,
  CompleteAdminManageReportPaths,
} from "@/shared/constants/paths/app/admin/adminPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";

/**
 * Hook de navegação para rotas do admin
 */
export const useAdminNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  return {
    // ROOT
    navigateToAdminRoot: () => navigateTo(AdminPaths.ROOT),
    hardNavigateToAdminRoot: () => hardNavigateTo(CompleteAdminPaths.ROOT),

    // DASHBOARD
    navigateToAdminDashboard: () => navigateTo(AdminPaths.DASHBOARD),
    hardNavigateToAdminDashboard: () => hardNavigateTo(CompleteAdminPaths.DASHBOARD),

    // USUÁRIOS
    navigateToManageUsers: () => navigateTo(AdminPaths.MANAGE_USERS),
    hardNavigateToManageUsers: () => hardNavigateTo(CompleteAdminPaths.MANAGE_USERS),

    navigateToManageUsersBin: () => navigateTo(AdminManageUserPaths.BIN),
    hardNavigateToManageUsersBin: () => hardNavigateTo(CompleteAdminManageUserPaths.BIN),

    navigateToManageUsersInvitations: () => navigateTo(AdminManageUserPaths.REQUESTS),
    hardNavigateToManageUsersInvitations: () => hardNavigateTo(CompleteAdminManageUserPaths.REQUESTS),

    // EVENTOS
    navigateToManageEvents: () => navigateTo(AdminPaths.MANAGE_EVENTS),
    hardNavigateToManageEvents: () => hardNavigateTo(CompleteAdminPaths.MANAGE_EVENTS),

    // RELATÓRIOS
    navigateToManageReports: () => navigateTo(AdminPaths.MANAGE_REPORTS),
    hardNavigateToManageReports: () => hardNavigateTo(CompleteAdminPaths.MANAGE_REPORTS),

    navigateToManageReportsBin: () => navigateTo(AdminManageReportPaths.BIN),
    hardNavigateToManageReportsBin: () => hardNavigateTo(CompleteAdminManageReportPaths.BIN),
  };
};

export default useAdminNavigation;