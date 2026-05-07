import {
  AdminPaths,
  CompleteAdminPaths,
  AdminManageUserPaths,
  CompleteAdminManageUserPaths,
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

    navigateToManageUsersInvitations: () => navigateTo(AdminManageUserPaths.INVITATIONS),
    hardNavigateToManageUsersInvitations: () => hardNavigateTo(CompleteAdminManageUserPaths.INVITATIONS),

    // EVENTOS
    navigateToManageEvents: () => navigateTo(AdminPaths.MANAGE_EVENTS),
    hardNavigateToManageEvents: () => hardNavigateTo(CompleteAdminPaths.MANAGE_EVENTS),

    // RELATÓRIOS
    navigateToEvaluationReports: () => navigateTo(AdminPaths.EVALUATION_REPORTS),
    hardNavigateToEvaluationReports: () => hardNavigateTo(CompleteAdminPaths.EVALUATION_REPORTS),

    // LOGS DE ATIVIDADE
    navigateToActivityLogs: () => navigateTo(AdminPaths.ACTIVITY_LOGS),
    hardNavigateToActivityLogs: () => hardNavigateTo(CompleteAdminPaths.ACTIVITY_LOGS),
  };
};

export default useAdminNavigation;