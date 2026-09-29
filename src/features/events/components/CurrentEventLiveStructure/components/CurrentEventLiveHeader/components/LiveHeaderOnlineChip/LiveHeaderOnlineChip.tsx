import React, { useRef, useState } from "react";
import { TbUsers } from "react-icons/tb";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import OnlineMembersPopover from "@/features/events/components/OnlineMembersPopover";
import type { EventCompactMember } from "@/features/events/types/event.view.types";
import LiveHeaderChip, { type LiveHeaderChipSize } from "../LiveHeaderChip/LiveHeaderChip";

interface LiveHeaderOnlineChipProps {
  members: EventCompactMember[];
  count: number;
  size?: LiveHeaderChipSize;
}

// Quem está online agora — avatares + contagem; abre a lista completa (mesmo
// OnlineMembersPopover do header de edição). No tamanho "sm" (mobile) troca os
// avatares por um ícone pra caber na linha.
const LiveHeaderOnlineChip: React.FC<LiveHeaderOnlineChipProps> = ({ members, count, size = "md" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const showAvatars = size === "md" && members.length > 0;

  return (
    <>
      <LiveHeaderChip
        ref={triggerRef}
        size={size}
        isActive={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        dot={size === "sm" && count > 0 ? "live" : null}
        icon={
          showAvatars ? (
            <AvatarGroup members={members} count={count} variant="neutral" size={22} maxVisible={3} hasLabel={false} />
          ) : (
            <TbUsers size={17} />
          )
        }
        value={count}
        label="online"
        aria-label={`${count} ${count === 1 ? "pessoa online" : "pessoas online"} agora`}
      />

      <OnlineMembersPopover
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        triggerRef={triggerRef}
        members={members}
        onlineCount={count}
      />
    </>
  );
};

export default LiveHeaderOnlineChip;
