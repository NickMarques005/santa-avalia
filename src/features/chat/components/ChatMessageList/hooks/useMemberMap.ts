import { ChatGroupMember } from "@/shared/types/features/chat/chat.types";
import { useMemo } from "react";

export const  useMemberMap = (members: ChatGroupMember[]) => {
  return useMemo(() => {
    const map = new Map<string, ChatGroupMember>();
    members.forEach((m) => map.set(m.id, m));
    return map;
  }, [members]);
}
