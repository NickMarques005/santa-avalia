import React from "react";
import { motion } from "framer-motion";
import { LuUsers } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import { AdminUsersSectionProps } from "./types";
import styles from "./AdminUsersSection.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { CompleteAdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { AppUser } from "@/shared/types/user/user.types";
import AdminUserTableCard from "@/shared/components/display/card/admin/AdminUserInlineCard";

const PREVIEW_COUNT = 20;

type UserAction = "view" | "delete";

const AdminUsersSection: React.FC<AdminUsersSectionProps> = ({ users }) => {
    const preview = users.slice(0, PREVIEW_COUNT);

    const handleAction = (value: UserAction, user: AppUser) => {
        if (value === "view")   console.log("ver detalhes", user);
        if (value === "delete") console.log("mover para lixeira", user);
    };

    return (
        <DashboardCardSection
            header={{
                title: "Usuários recentes",
                subtitle: "Últimos cadastros e acessos",
                actionSlot: (
                    <ButtonLink
                        href={CompleteAdminManageUserPaths.ROOT}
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
            {users.length === 0 ? (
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
                        <span className={`${styles.col} ${styles.colProviders}`}>Provedores</span>
                        <span className={`${styles.col} ${styles.colStatus}`}>Status</span>
                        <span className={`${styles.col} ${styles.colActions}`} />
                    </div>

                    <div className={styles.tableBody}>
                        {preview.map((user, i) => (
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
                                <AdminUserTableCard user={user} onAction={handleAction} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}
        </DashboardCardSection>
    );
};

export default AdminUsersSection;