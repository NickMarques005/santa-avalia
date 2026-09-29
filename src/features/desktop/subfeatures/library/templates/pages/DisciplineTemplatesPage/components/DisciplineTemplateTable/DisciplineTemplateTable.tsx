import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbSchool } from "react-icons/tb";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import styles from "./DisciplineTemplateTable.module.scss";

interface DisciplineTemplateTableProps {
  columns: GridColDef<TemplateDiscipline>[];
  items: TemplateDiscipline[];
  total: number;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  height?: number | string;
}

const DisciplineTemplateTable: React.FC<DisciplineTemplateTableProps> = ({
  columns,
  items,
  total,
  isLoading = false,
  paginationModel,
  onPaginationModelChange,
  height = "100%",
}) => (
  <MuiBaseTable<TemplateDiscipline>
    columns={columns}
    rows={items}
    total={total}
    paginationMode="server"
    paginationModel={paginationModel}
    onPaginationModelChange={onPaginationModelChange}
    pageSizeOptions={[10, 25, 50]}
    loading={isLoading}
    className={styles.tableWrap}
    minHeight={480}
    height={height}
    maxHeight={"auto"}
    loadingScheme="primary"
    styleOverrides={{ rowHoverBackground: "#fafafa" }}
    emptyFallback={
      <EmptyStateFallback
        title="Nenhum template de disciplina encontrado"
        description="Nenhuma disciplina cadastrada como template ainda."
        icon={<TbSchool size={36} color="#cbd5e1" />}
        size="small"
        showCircularBackground
        centered
      />
    }
  />
);

export default DisciplineTemplateTable;
