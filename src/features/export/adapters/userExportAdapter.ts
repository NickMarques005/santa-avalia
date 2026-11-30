import type { AppUser } from "@/features/user/types/user.types";
import { ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { formatMessageTime } from "@/shared/utils/date/formatDate";
import type {
  CsvExportPayload,
  ExportColumn,
  ExportRow,
  ExportSheet,
  XlsxExportPayload,
} from "@/shared/lib/export";
import { buildExportFilename, buildMetaRow } from "@/shared/lib/export";
import { XlsxThemeId } from "@/shared/lib/export/types";

const USER_COLUMNS: ExportColumn[] = [
  { key: "name", label: "Nome", width: 30 },
  { key: "username", label: "Username", width: 22 },
  { key: "email", label: "E-mail", width: 36 },
  { key: "role", label: "Cargo", width: 18 },
  { key: "status", label: "Status", width: 14 },
  { key: "providers", label: "Provedores", width: 28 },
  { key: "createdAt", label: "Criado em", width: 22 },
];

const BIN_USER_COLUMNS: ExportColumn[] = [
  ...USER_COLUMNS,
  { key: "deletedAt", label: "Deletado em", width: 22 },
];

const STATUS_LABELS: Record<string, string> = {
  active: "Ativo",
  inactive: "Inativo",
  pending: "Pendente",
};

const userToRow = (user: AppUser): ExportRow => ({
  name: user.name ?? "—",
  username: user.username ? `@${user.username}` : "—",
  email: user.email ?? "—",
  role: ROLE_LABELS[user.role as keyof typeof ROLE_LABELS] ?? user.role ?? "—",
  status: STATUS_LABELS[user.status ?? "active"] ?? user.status ?? "—",
  providers: user.providers?.join(", ") || "—",
  createdAt: user.createdAt ? formatMessageTime(user.createdAt) : "—",
});

const binUserToRow = (user: AppUser): ExportRow => ({
  ...userToRow(user),
  deletedAt: user.deletedAt ? formatMessageTime(user.deletedAt) : "—",
});

interface BuildSheetOptions {
  users: AppUser[];
  isBin?: boolean;
  sheetName?: string;
}

export const buildUsersSheet = ({
  users,
  isBin = false,
  sheetName,
}: BuildSheetOptions): ExportSheet => ({
  name: sheetName ?? (isBin ? "Lixeira" : "Usuários"),
  columns: isBin ? BIN_USER_COLUMNS : USER_COLUMNS,
  rows: users.map(isBin ? binUserToRow : userToRow),
  metaRow: buildMetaRow(users.length),
  freezeHeader: true,
});

export const buildUsersXlsxPayload = (
  users: AppUser[],
  context?: string,
  theme?: XlsxThemeId,
): XlsxExportPayload => {
  const active = users.filter((u) => u.status === "active");
  const inactive = users.filter((u) => u.status === "inactive");
  const pending = users.filter((u) => u.status === "awaiting_approval");

  const sheets: ExportSheet[] = [
    buildUsersSheet({ users, sheetName: "Todos" }),
  ];
  if (active.length)
    sheets.push(buildUsersSheet({ users: active, sheetName: "Ativos" }));
  if (inactive.length)
    sheets.push(buildUsersSheet({ users: inactive, sheetName: "Inativos" }));
  if (pending.length)
    sheets.push(buildUsersSheet({ users: pending, sheetName: "Aguardando aprovação" }));

  return {
    filename: buildExportFilename({ entity: "usuarios", context }),
    sheets,
    theme,
    meta: { subject: "Lista de Usuários" },
  };
};

export const buildBinUsersXlsxPayload = (
  users: AppUser[],
  theme?: XlsxThemeId,
): XlsxExportPayload => ({
  filename: buildExportFilename({ entity: "usuarios", context: "lixeira" }),
  sheets: [buildUsersSheet({ users, isBin: true, sheetName: "Lixeira" })],
  theme,
  meta: { subject: "Usuários — Lixeira" },
});

export const buildUsersCsvPayload = (
  users: AppUser[],
  options?: { isBin?: boolean; context?: string },
): CsvExportPayload => ({
  filename: buildExportFilename({
    entity: "usuarios",
    context: options?.isBin ? "lixeira" : options?.context,
  }),
  sheet: buildUsersSheet({ users, isBin: options?.isBin }),
  delimiter: ";",
  encoding: "utf-8-bom",
});
