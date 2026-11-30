import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { IoDocumentAttachOutline } from "react-icons/io5";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

interface FormLinksTableProps {
  columns: GridColDef<SessionFormAssignmentItem>[];
  items: SessionFormAssignmentItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  height?: number | string;
}

// MuiBaseTable<T> exige T compatível com {id?: string} — SessionFormAssignmentItem
// não tem `id` (usa `assignmentId`), daí o `id` extra só pra satisfazer o
// generic (rowIdGetter já resolve a identidade real da linha pro DataGrid).
type FormLinksTableRow = SessionFormAssignmentItem & { id: string };

// paginationMode="server" — items já vem só com a página atual, mesma
// estratégia de EventProjectTable (useListEventFormAssignments é
// server-side de verdade).
const FormLinksTable: React.FC<FormLinksTableProps> = ({
  columns,
  items,
  total,
  isFilterActive = false,
  isLoading = false,
  paginationModel,
  onPaginationModelChange,
  height = "100%",
}) => {
  const rows: FormLinksTableRow[] = items.map((item) => ({ ...item, id: item.assignmentId }));

  return (
    <MuiBaseTable<FormLinksTableRow>
      columns={columns}
      rows={rows}
      total={total}
      rowIdGetter={(row) => row.assignmentId}
      paginationMode="server"
      paginationModel={paginationModel}
      onPaginationModelChange={onPaginationModelChange}
      pageSizeOptions={[10, 24, 50]}
      loading={isLoading}
      minHeight={480}
      height={height}
      maxHeight={740}
      loadingScheme="primary"
      styleOverrides={{ rowHoverBackground: "#fafafa" }}
      emptyFallback={
        <EmptyStateFallback
          title="Nenhum vínculo encontrado"
          description={
            isFilterActive
              ? "Tente ajustar os filtros de busca."
              : "Nenhum formulário vinculado a um projeto neste evento ainda."
          }
          icon={<IoDocumentAttachOutline size={36} color="#cbd5e1" />}
          size="small"
          showCircularBackground
          centered
        />
      }
    />
  );
};

export default FormLinksTable;
