import { LuEllipsisVertical } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

interface HeaderActionDropdownProps<T extends string> {
  actions: ActionDropdownOption<T>[];
  onSelect: (value: T) => void;
  ariaLabel?: string;
}

// Gatilho de ActionDropdown com o mesmo visual do HeaderIconAction (ghost
// branco, circular, ícone 20) e o mesmo tooltip do MUI — o `title` nativo é
// zerado pra não empilhar duas dicas.
const HeaderActionDropdown = <T extends string>({
  actions,
  onSelect,
  ariaLabel = "Mais ações",
}: HeaderActionDropdownProps<T>) => (
    <ActionDropdown<T>
      iconOnly
      icon={LuEllipsisVertical}
      iconSize={20}
      ariaLabel={ariaLabel}
      title={ariaLabel}
      showChevron={false}
      radius="circle"
      buttonVariant="ghost"
      buttonScheme="white"
      actions={actions}
      onSelect={onSelect}
    />
);

export default HeaderActionDropdown;
