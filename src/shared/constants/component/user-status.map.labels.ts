import { AppUserStatus } from "@/shared/types/user/user.types";

export interface UserStatusConfig {
    label: string;
    color: string;
    bg: string;
    border: string;
}

export const USER_STATUS_CONFIG: Record<AppUserStatus, UserStatusConfig> = {
    active: {
        label: "Ativo",
        color: "#059669",
        bg: "#ecfdf5",
        border: "#a7f3d0",
    },
    pending: {
        label: "Pendente",
        color: "#d97706",
        bg: "#fffbeb",
        border: "#fde68a",
    },
    inactive: {
        label: "Inativo",
        color: "#9ca3af",
        bg: "#f3f4f6",
        border: "#e5e7eb",
    },
};

/**
 * Gera as iniciais de um nome para o avatar fallback.
 * Ex: "Ana Lima" → "AL"
 */
export const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/**
 * Gera uma cor de fundo determinística para o avatar baseada no nome.
 * Garante que o mesmo usuário sempre tenha a mesma cor.
 */
export const getAvatarColor = (name: string): string => {
    const COLORS = [
        { bg: "#eff6ff", color: "#1d4ed8" },
        { bg: "#f0fdf4", color: "#15803d" },
        { bg: "#fdf4ff", color: "#7e22ce" },
        { bg: "#fff7ed", color: "#c2410c" },
        { bg: "#fef2f2", color: "#b91c1c" },
        { bg: "#f0fdfa", color: "#0f766e" },
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = (hash * 31 + name.charCodeAt(i)) & 0xffffffff;
    }
    return COLORS[Math.abs(hash) % COLORS.length].bg;
};

export const getAvatarTextColor = (name: string): string => {
    const COLORS = [
        { bg: "#eff6ff", color: "#1d4ed8" },
        { bg: "#f0fdf4", color: "#15803d" },
        { bg: "#fdf4ff", color: "#7e22ce" },
        { bg: "#fff7ed", color: "#c2410c" },
        { bg: "#fef2f2", color: "#b91c1c" },
        { bg: "#f0fdfa", color: "#0f766e" },
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = (hash * 31 + name.charCodeAt(i)) & 0xffffffff;
    }
    return COLORS[Math.abs(hash) % COLORS.length].color;
};