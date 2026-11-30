import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LuUsers } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./AdminUsersSection.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { CompleteAdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { profileViewPath } from "@/shared/constants/paths/main/profilePaths";
import { useUser } from "@/app/contexts/global/user/UserContext";
import type { AppUser } from "@/shared/types/user/user.types";
import { isSelfUser } from "@/features/admin/helpers/isSelfUser";
import { useListAdminUsers } from "@/features/admin/services/userManagement/useListAdminUsers.api";
import AdminUserTableCard from "@/features/admin/pages/AdminDashboardPage/components/AdminUserInlineCard";
import type { AdminUserCardAction } from "@/features/admin/pages/AdminDashboardPage/components/AdminUserInlineCard/AdminUserTableCard";
import { useAdminUserEdit } from "@/features/admin/hooks/useAdminUserEdit";
import { useAdminUserTrash } from "@/features/admin/hooks/useAdminUserTrash";
import AdminUserActionPanels from "@/features/admin/components/AdminUserActionPanels";

const PREVIEW_COUNT = 5;

/** Últimos cadastros (a listagem do admin já vem do mais novo). Editar e lixeira acontecem aqui mesmo. */
const AdminUsersSection: React.FC = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useListAdminUsers({ limit: PREVIEW_COUNT });
  const users = data?.data ?? [];
  const { user: me } = useUser();

  const edit = useAdminUserEdit();
  const trash = useAdminUserTrash();

  // Só o perfil sai da página (é a página pública do usuário).
  const handleAction = (action: AdminUserCardAction, user: AppUser) => {
    if (action === "profile") navigate(profileViewPath(user.username));
    if (action === "edit") edit.open(user);
    if (action === "trash") trash.open(user);
  };

  return (
    <>
      <DashboardCardSection
        header={{
          title: "Usuários recentes",
          subtitle: "Últimos cadastros e acessos",
          actionSlot: (
            <ButtonLink
              to={CompleteAdminManageUserPaths.ROOT}
              variant="outline"
              scheme="admin"
              size="sm"
            >
              Gerenciar <MdArrowOutward />
            </ButtonLink>
          ),
        }}
        className={styles.card}
      >
        {isLoading ? (
          <SkeletonCardList items={PREVIEW_COUNT} cardHeight="56px" />
        ) : users.length === 0 ? (
          <EmptyStateFallback
            icon={<LuUsers />}
            size="small"
            title="Nenhum usuário encontrado"
            description="Ainda não há usuários cadastrados no sistema."
          />
        ) : (
          <div className={styles.table}>
            <div className={styles.tableHeader}>
              <span className={`${styles.col} ${styles.colUser}`}>Usuário</span>
              <span className={`${styles.col} ${styles.colRole}`}>Cargo</span>
              <span className={`${styles.col} ${styles.colProviders}`}>
                Provedores
              </span>
              <span className={`${styles.col} ${styles.colStatus}`}>Status</span>
              <span className={`${styles.col} ${styles.colActions}`} />
            </div>

            <div className={styles.tableBody}>
              {users.map((user, i) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.045,
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <AdminUserTableCard user={user} onAction={handleAction} isSelf={isSelfUser(user, me)} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </DashboardCardSection>

      <AdminUserActionPanels edit={edit} trash={trash} />
    </>
  );
};

export default AdminUsersSection;
