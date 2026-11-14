import React from "react";
import { LuTrash2 } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import EditUserFloatingPanel from "@/features/admin/components/EditUserFloatingPanel";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import type { useAdminUserEdit } from "@/features/admin/hooks/useAdminUserEdit";
import type { useAdminUserTrash } from "@/features/admin/hooks/useAdminUserTrash";

interface AdminUserActionPanelsProps {
  edit: ReturnType<typeof useAdminUserEdit>;
  trash: ReturnType<typeof useAdminUserTrash>;
}

/** Painel de edição + confirmação da lixeira de um usuário — par de `useAdminUserEdit`/`useAdminUserTrash`. */
const AdminUserActionPanels: React.FC<AdminUserActionPanelsProps> = ({ edit, trash }) => {
  const trashName = trash.panel.payload?.name ?? "este usuário";

  return (
    <>
      <EditUserFloatingPanel
        isOpen={edit.panel.isOpen}
        onClose={edit.panel.close}
        user={edit.panel.payload}
        onSave={edit.save}
        isLoading={edit.isSaving}
        primaryButtonScheme="admin"
      />

      <ConfirmationFloatingPanel
        isOpen={trash.panel.isOpen}
        onClose={trash.panel.close}
        onConfirm={trash.confirm}
        title="Remover usuário"
        description={textHighlight(
          `Remover "${trashName}"? O usuário será enviado para a Lixeira e poderá ser recuperado posteriormente.`,
          [trashName],
        )}
        confirmText="Remover"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />
    </>
  );
};

export default AdminUserActionPanels;
