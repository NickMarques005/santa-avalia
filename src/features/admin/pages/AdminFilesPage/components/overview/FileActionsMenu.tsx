import React from "react";
import { LuDownload, LuEllipsisVertical, LuExternalLink, LuTrash2 } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { StorageFileItem } from "@/features/admin/types/adminOperations.types";

type FileAction = "open" | "download" | "delete";

const ACTIONS: ActionDropdownOption<FileAction>[] = [
  { label: "Abrir", value: "open", icon: LuExternalLink },
  { label: "Baixar", value: "download", icon: LuDownload },
  { label: "Apagar", value: "delete", icon: LuTrash2, variant: "danger", hasBottomDivider: false },
];

interface FileActionsMenuProps {
  file: StorageFileItem;
  onOpen: (file: StorageFileItem) => void;
  onDownload: (files: StorageFileItem[]) => void;
  onDelete: (files: StorageFileItem[]) => void;
}

// Menu ⋮ de um arquivo (maiores arquivos e tabela).
const FileActionsMenu: React.FC<FileActionsMenuProps> = ({ file, onOpen, onDownload, onDelete }) => (
  <ActionDropdown
    actions={ACTIONS}
    onSelect={(action) => {
      if (action === "open") onOpen(file);
      if (action === "download") onDownload([file]);
      if (action === "delete") onDelete([file]);
    }}
    icon={LuEllipsisVertical}
    iconSize={18}
    iconOnly
    showChevron={false}
    buttonVariant="ghost"
    buttonScheme="neutral"
    buttonSize="sm"
    ariaLabel={`Ações de ${file.name}`}
    dropdownMaxWidth={180}
  />
);

export default FileActionsMenu;
