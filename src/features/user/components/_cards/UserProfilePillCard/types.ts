import { CompactAppUser } from "@/features/user/types/user.types";

export type UserProfilePillCardProps = {
    // Só o que o card exibe (a lista pública de colaboradores não traz papel).
    user: Pick<CompactAppUser, "id" | "name" | "username" | "avatar">;
    to?: string;
    onClick?: () => void;
    className?: string;
};