import {
  CompleteAdminPaths,
  CompleteAdminManageUserPaths,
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
    navigateToAdminRoot: () => navigateTo(CompleteAdminPaths.ROOT),
    hardNavigateToAdminRoot: () => hardNavigateTo(CompleteAdminPaths.ROOT),

    // DASHBOARD
    navigateToAdminDashboard: () => navigateTo(CompleteAdminPaths.DASHBOARD),
    hardNavigateToAdminDashboard: () => hardNavigateTo(CompleteAdminPaths.DASHBOARD),

    // USUÁRIOS
    navigateToManageUsers: () => navigateTo(CompleteAdminPaths.MANAGE_USERS),
    hardNavigateToManageUsers: () => hardNavigateTo(CompleteAdminPaths.MANAGE_USERS),

    navigateToManageUsersBin: () => navigateTo(CompleteAdminManageUserPaths.BIN),
    hardNavigateToManageUsersBin: () => hardNavigateTo(CompleteAdminManageUserPaths.BIN),

    navigateToManageUsersInvitations: () => navigateTo(CompleteAdminManageUserPaths.REQUESTS),
    hardNavigateToManageUsersInvitations: () => hardNavigateTo(CompleteAdminManageUserPaths.REQUESTS),

    // EVENTOS
    navigateToManageEvents: () => navigateTo(CompleteAdminPaths.MANAGE_EVENTS),
    hardNavigateToManageEvents: () => hardNavigateTo(CompleteAdminPaths.MANAGE_EVENTS),

    // RELATÓRIOS
    navigateToManageReports: () => navigateTo(CompleteAdminPaths.MANAGE_REPORTS),
    hardNavigateToManageReports: () => hardNavigateTo(CompleteAdminPaths.MANAGE_REPORTS),

    navigateToManageReportsBin: () => navigateTo(CompleteAdminManageReportPaths.BIN),
    hardNavigateToManageReportsBin: () => hardNavigateTo(CompleteAdminManageReportPaths.BIN),
  };
};

export default useAdminNavigation;