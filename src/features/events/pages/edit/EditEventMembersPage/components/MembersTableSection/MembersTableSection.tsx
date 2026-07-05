import React, { useMemo, useState } from "react";
import styles from "./MembersTableSection.module.scss";
import { EventMember } from "@/shared/types/features/event/event.types";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import Button from "@/shared/components/controls/toggle/button/Button";
import { GridPaginationModel } from "@mui/x-data-grid";
import { AppUser } from "@/shared/types/user/user.types";
import { LuDownload, LuSquareCheck } from "react-icons/lu";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbUsers } from "react-icons/tb";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import { getMembersTableColumns } from "../MembersTableColumns";

interface MembersTableSectionProps {
  members: EventMember[];
  searchQuery: string;
  onSearchChange: (v: string) => void;
  roleFilter: string | undefined;
  onRoleFilterChange: (v: string | undefined) => void;
  statusFilter: string | undefined;
  onStatusFilterChange: (v: string | undefined) => void;
  permissionFilter: string | undefined;
  onPermissionFilterChange: (v: string | undefined) => void;
  orderFilter: string;
  onOrderFilterChange: (v: string) => void;
  onViewProfile: (username: string) => void;
}

const ROLE_OPTIONS = [
  { label: "Todas as funções", value: "all" },
  { label: "Admin", value: "administrador" },
  { label: "Gerente", value: "gerente" },
  { label: "Avaliador", value: "avaliador" },
];

const STATUS_OPTIONS = [
  { label: "Todos os status", value: "all" },
  { label: "Ativo", value: "active" },
  { label: "Pendente", value: "awaiting_approval" },
  { label: "Inativo", value: "inactive" },
];

const PERMISSION_OPTIONS = [
  { label: "Todas permissões", value: "all" },
  { label: "Acesso total", value: "full" },
  { label: "Projetos e recursos", value: "projects" },
  { label: "Avaliações e relatórios", value: "evaluations" },
  { label: "Visualização limitada", value: "view" },
];

const ORDER_OPTIONS = [
  { label: "Mais ativos", value: "most_active" },
  { label: "Nome (A-Z)", value: "name_asc" },
  { label: "Função", value: "role" },
  { label: "Último acesso", value: "last_access" },
];

const MembersTableSection: React.FC<MembersTableSectionProps> = ({
  members,
  searchQuery,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  statusFilter,
  onStatusFilterChange,
  permissionFilter,
  onPermissionFilterChange,
  orderFilter,
  onOrderFilterChange,
  onViewProfile,
}) => {
  const [selectionMode, setSelectionMode] = useState(false);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  const filteredMembers = useMemo(() => {
    let result = [...members];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.email?.toLowerCase().includes(q) ||
          (m.role ?? "").toLowerCase().includes(q),
      );
    }
    if (roleFilter && roleFilter !== "all") {
      result = result.filter((m) => m.role === roleFilter);
    }
    if (statusFilter && statusFilter !== "all") {
      result = result.filter((m) => m.status === statusFilter);
    }
    return result;
  }, [members, searchQuery, roleFilter, statusFilter]);

  const columns = useMemo(
    () =>
      getMembersTableColumns({
        filteredMembers: filteredMembers as AppUser[],
        onViewProfile,
      }),
    [filteredMembers, onViewProfile],
  );

  const isFilterActive = !!(
    searchQuery ||
    (roleFilter && roleFilter !== "all") ||
    (statusFilter && statusFilter !== "all")
  );

  return (
    <div className={styles.section}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchDynamicInputField
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Buscar por nome, e-mail ou função..."
            inputSize="md"
            className={styles.searchField}
          />

          <SelectDropdown
            options={ROLE_OPTIONS}
            selected={roleFilter ?? "all"}
            onChange={(v) => onRoleFilterChange(v === "all" ? undefined : v)}
            placeholder="Função"
            size="md"
            variant="none"
          />

          <SelectDropdown
            options={STATUS_OPTIONS}
            selected={statusFilter ?? "all"}
            onChange={(v) => onStatusFilterChange(v === "all" ? undefined : v)}
            placeholder="Status"
            size="md"
            variant="none"
          />

          <SelectDropdown
            options={PERMISSION_OPTIONS}
            selected={permissionFilter ?? "all"}
            onChange={(v) =>
              onPermissionFilterChange(v === "all" ? undefined : v)
            }
            placeholder="Permissão"
            size="md"
            variant="none"
          />

          <SelectDropdown
            options={ORDER_OPTIONS}
            selected={orderFilter}
            onChange={onOrderFilterChange}
            placeholder="Ordenar"
            size="md"
            variant="none"
          />
        </div>

        <div className={styles.toolbarRight}>
          <Button
            variant="outline"
            scheme="neutral"
            leftIcon={LuSquareCheck}
            onClick={() => setSelectionMode((p) => !p)}
          >
            Selecionar
          </Button>
          <Button
            variant="outline"
            scheme="neutral"
            leftIcon={LuDownload}
            onClick={() => console.log("exportar lista")}
          >
            Exportar lista
          </Button>
        </div>
      </div>

      {/* Tabela */}
      <MuiBaseTable<AppUser>
        columns={columns}
        rows={filteredMembers as AppUser[]}
        total={filteredMembers.length}
        paginationMode="client"
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        pageSizeOptions={[10, 25, 50]}
        checkboxSelection={selectionMode}
        className={styles.tableWrap}
        height={520}
        loadingScheme="primary"
        styleOverrides={{ rowHoverBackground: "#fafafa" }}
        emptyFallback={
          <EmptyStateFallback
            title="Nenhum membro encontrado"
            description={
              isFilterActive
                ? "Tente ajustar os filtros de busca."
                : "Não há membros cadastrados neste evento."
            }
            icon={<TbUsers size={36} color="#cbd5e1" />}
            size="small"
            showCircularBackground
            centered
          />
        }
      />
    </div>
  );
};

export default MembersTableSection;
