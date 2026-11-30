import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import styles from "./EditEventInvitationsTableColumns.module.scss";
import { getInitials } from "@/shared/utils/string/getInitials";
import { formatDateCustom } from "@/shared/utils/date/formatDate";
import { LuEllipsisVertical } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import type { EventInvitation } from "@/features/events/types/eventInvitation.types";
import type { MembersCollaborationEntry } from "@/features/events/subfeatures/edit/contexts/MembersCollaborationContext";

interface EditEventInvitationsTableColumnsParams {
  onAccept: (invitation: EventInvitation) => void;
  onReject: (invitation: EventInvitation) => void;
  onCancel: (invitation: EventInvitation) => void;
  onResend: (invitation: EventInvitation) => void;
  // Evento terminado: aceitar e reenviar ficam de fora (o backend também recusa); recusar e cancelar seguem.
  locked?: boolean;
  // Presença de objeto (opcional) — quem mais está com o menu de ações desta
  // linha aberto agora, indexado por invitationId (ver RDN §4: indicador,
  // nunca lock).
  entriesByTarget?: Map<string, MembersCollaborationEntry[]>;
  onActionsOpenChange?: (invitationId: string, open: boolean) => void;
}

export const getEditEventInvitationsTableColumns = ({
  onAccept,
  onReject,
  onCancel,
  onResend,
  locked = false,
  entriesByTarget,
  onActionsOpenChange,
}: EditEventInvitationsTableColumnsParams): GridColDef<EventInvitation>[] => {
  return [
    {
      field: "person",
      headerName: "Usuário",
      flex: 2,
      minWidth: 200,
      sortable: false,
      renderCell: (params: GridRenderCellParams<EventInvitation>) => {
        const row = params.row;
        const person = row.type === "entry_request" ? row.requester : row.target;
        const name = person?.name ?? "Usuário";
        return (
          <MuiTableCellContent>
            <div className={styles.avatar}>
              {person?.avatar ? (
                <img src={person.avatar} alt={name} />
              ) : (
                <span>{getInitials(name)}</span>
              )}
            </div>
            <span className={styles.name}>{name}</span>
            <ObjectPresenceBadge
              entries={entriesByTarget?.get(row.id) ?? []}
              labelRenderer={(entry) => `${entry.actor.name} está com o menu aberto`}
            />
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "type",
      headerName: "Tipo",
      flex: 1,
      minWidth: 130,
      sortable: false,
      renderCell: (params: GridRenderCellParams<EventInvitation>) => (
        <MuiTableCellContent>
          <span
            className={
              params.row.type === "entry_request" ? styles.badgeRequest : styles.badgeInvite
            }
          >
            {params.row.type === "entry_request" ? "Solicitação" : "Convite"}
          </span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "createdAt",
      headerName: "Criado em",
      flex: 1,
      minWidth: 130,
      sortable: false,
      renderCell: (params: GridRenderCellParams<EventInvitation>) => (
        <MuiTableCellContent>
          <span className={styles.cellText}>{formatDateCustom(params.row.createdAt)}</span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "expiresAt",
      headerName: "Expira em",
      flex: 1,
      minWidth: 130,
      sortable: false,
      renderCell: (params: GridRenderCellParams<EventInvitation>) => (
        <MuiTableCellContent>
          <span className={styles.cellText}>{formatDateCustom(params.row.expiresAt)}</span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "actions",
      headerName: "",
      flex: 0,
      width: 64,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams<EventInvitation>) => {
        const row = params.row;
        const isRequest = row.type === "entry_request";

        const actions = isRequest
          ? [
              ...(locked ? [] : [{ label: "Aceitar", value: "accept", variant: "default" as const }]),
              { label: "Recusar", value: "reject", variant: "danger" as const },
            ]
          : [
              ...(locked ? [] : [{ label: "Reenviar", value: "resend", variant: "default" as const }]),
              { label: "Cancelar convite", value: "cancel", variant: "danger" as const },
            ];

        return (
          <MuiTableCellContent className={styles.cellActions}>
            <ActionDropdown
              actions={actions}
              onSelect={(value) => {
                if (value === "accept") onAccept(row);
                if (value === "reject") onReject(row);
                if (value === "cancel") onCancel(row);
                if (value === "resend") onResend(row);
              }}
              buttonVariant="outline"
              buttonScheme="neutral"
              icon={LuEllipsisVertical}
              iconSize={16}
              ariaLabel={`Ações do convite de ${(isRequest ? row.requester : row.target)?.name ?? ""}`}
              dropdownMaxWidth={180}
              showChevron={false}
              onOpenChange={(open) => onActionsOpenChange?.(row.id, open)}
            />
          </MuiTableCellContent>
        );
      },
    },
  ];
};
