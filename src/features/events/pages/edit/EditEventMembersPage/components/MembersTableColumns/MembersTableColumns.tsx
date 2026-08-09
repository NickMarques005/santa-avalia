import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import styles from "./MembersTableColumns.module.scss";
import { AppUser } from "@/features/user/types/user.types";
import { ROLE_LABELS_SHORT } from "@/shared/types/auth/userRole.types";
import { getInitials } from "@/shared/utils/string/getInitials";
import { LuEllipsisVertical } from "react-icons/lu";
import clsx from "clsx";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";

// Mock data — substituir por campos reais quando o backend retornar
const MOCK_LAST_ACCESS: Record<number, string> = {
  0: "Hoje, 10:24",
  1: "Ontem, 18:15",
  2: "Hoje, 09:42",
  3: "Hoje, 08:31",
  4: "Ontem, 16:05",
  5: "Hoje, 07:50",
  6: "—",
};

const MOCK_LINKED: Record<number, string> = {
  0: "5 projetos",
  1: "8 projetos",
  2: "12 avaliações",
  3: "7 avaliações",
  4: "3 projetos",
  5: "4 projetos",
  6: "Sem vínculo",
};

const getStatusClass = (status?: string): string => {
  const map: Record<string, string> = {
    active: styles.statusActive,
    inactive: styles.statusInactive,
    awaiting_approval: styles.statusPending,
  };
  return map[status ?? "active"] ?? styles.statusActive;
};

const getStatusLabel = (status?: string): string => {
  const map: Record<string, string> = {
    active: "Ativo",
    inactive: "Inativo",
    awaiting_approval: "Pendente",
  };
  return map[status ?? "active"] ?? "Ativo";
};

const getRoleStyle = (
  role?: string | null,
): { bg: string; color: string; border: string } => {
  const map: Record<string, { bg: string; color: string; border: string }> = {
    administrador: { bg: "#fef2f2", color: "#b91c1c", border: "#fca5a5" },
    gerente: { bg: "#eff6ff", color: "#1d4ed8", border: "#93c5fd" },
    avaliador: { bg: "#f5f3ff", color: "#7c3aed", border: "#c4b5fd" },
  };
  return map[role ?? ""] ?? { bg: "#f1f5f9", color: "#475569", border: "#cbd5e1" };
};

const getPermissionsForRole = (role?: string | null): string[] => {
  const map: Record<string, string[]> = {
    administrador: ["Gerenciar evento", "Editar recursos"],
    gerente: ["Gerenciar projetos", "Editar recursos"],
    avaliador: ["Avaliar", "Ver relatórios"],
  };
  return map[role ?? ""] ?? ["Visualizar"];
};

interface MembersTableColumnsParams {
  filteredMembers: AppUser[];
  onViewProfile: (username: string) => void;
}

export const getMembersTableColumns = ({
  filteredMembers,
  onViewProfile,
}: MembersTableColumnsParams): GridColDef<AppUser>[] => {
  const rowActionOptions = [
    { label: "Ver perfil", value: "view_profile", variant: "default" as const },
    { label: "Editar função", value: "edit_role", variant: "default" as const },
    { label: "Remover", value: "remove", variant: "danger" as const },
  ];

  return [
    {
      field: "name",
      headerName: "Membro",
      flex: 2,
      minWidth: 200,
      renderCell: (params: GridRenderCellParams<AppUser>) => {
        const row = params.row;
        return (
          <div className={styles.cell}>
            <div className={styles.avatar}>
              {row.avatar ? (
                <img src={row.avatar} alt={row.name} />
              ) : (
                <span>{getInitials(row.name)}</span>
              )}
            </div>
            <div className={styles.memberInfo}>
              <span className={styles.memberName}>{row.name}</span>
              <span className={styles.memberEmail}>{row.email}</span>
            </div>
          </div>
        );
      },
    },
    {
      field: "role",
      headerName: "Função",
      flex: 1,
      minWidth: 110,
      renderCell: (params: GridRenderCellParams<AppUser>) => {
        const role = params.value as string | null;
        const roleStyle = getRoleStyle(role);
        return (
          <div className={styles.cell}>
            <span
              className={styles.roleChip}
              style={{
                background: roleStyle.bg,
                color: roleStyle.color,
                borderColor: roleStyle.border,
              }}
            >
              {ROLE_LABELS_SHORT[role as keyof typeof ROLE_LABELS_SHORT] ?? role ?? "—"}
            </span>
          </div>
        );
      },
    },
    {
      field: "permissions",
      headerName: "Permissões",
      flex: 2,
      minWidth: 180,
      sortable: false,
      renderCell: (params: GridRenderCellParams<AppUser>) => {
        const perms = getPermissionsForRole(params.row.role);
        const visible = perms.slice(0, 2);
        const extra = perms.length - visible.length;
        return (
          <div className={styles.cell}>
            <div className={styles.permsInner}>
              {visible.map((p) => (
                <span key={p} className={styles.permChip}>{p}</span>
              ))}
              {extra > 0 && <span className={styles.permExtra}>+{extra}</span>}
            </div>
          </div>
        );
      },
    },
    {
      field: "linked",
      headerName: "Vinculado a",
      flex: 1,
      minWidth: 120,
      sortable: false,
      renderCell: (params: GridRenderCellParams<AppUser>) => {
        const idx = filteredMembers.findIndex((m) => m.id === params.row.id);
        return (
          <div className={styles.cell}>
            <span className={styles.cellText}>{MOCK_LINKED[idx] ?? "—"}</span>
          </div>
        );
      },
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: 100,
      renderCell: (params: GridRenderCellParams<AppUser>) => {
        const status = params.row.status as string;
        return (
          <div className={styles.cell}>
            <span className={clsx(styles.statusBadge, getStatusClass(status))}>
              <span className={styles.statusDot} />
              {getStatusLabel(status)}
            </span>
          </div>
        );
      },
    },
    {
      field: "lastAccess",
      headerName: "Último acesso",
      flex: 1,
      minWidth: 130,
      sortable: false,
      renderCell: (params: GridRenderCellParams<AppUser>) => {
        const idx = filteredMembers.findIndex((m) => m.id === params.row.id);
        return (
          <div className={styles.cell}>
            <span className={styles.cellText}>{MOCK_LAST_ACCESS[idx] ?? "—"}</span>
          </div>
        );
      },
    },
    {
      field: "actions",
      headerName: "",
      flex: 0,
      width: 64,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams<AppUser>) => {
        const row = params.row;
        return (
          <div className={styles.cellActions}>
            <ActionDropdown
              actions={rowActionOptions}
              onSelect={(value) => {
                if (value === "view_profile" && row.username) {
                  onViewProfile(row.username);
                }
              }}
              buttonVariant="outline"
              buttonScheme="neutral"
              icon={LuEllipsisVertical}
              iconSize={16}
              ariaLabel={`Ações de ${row.name}`}
              dropdownMaxWidth={170}
              showChevron={false}
            />
          </div>
        );
      },
    },
  ];
};