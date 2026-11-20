import type { ProfileEventItem } from "@/features/profile/types/profile.types";
import { formatCount } from "@/shared/utils/string/pluralize";

const VISIBILITY_LABEL: Record<string, string> = {
  private: "Privado",
  internal: "Interno",
  unlisted: "Só por link",
};

/** "Organizador" / "Membro" (+ "· Privado" para o dono, que recebe a visibilidade). */
export const describeEventRole = (event: ProfileEventItem): string => {
  const parts = [event.roleInEvent === "organizer" ? "Organizador" : "Membro"];
  const visibility = event.visibility ? VISIBILITY_LABEL[event.visibility] : null;
  if (visibility) parts.push(visibility);
  return parts.join(" · ");
};

/** "48 projetos · 14 membros" (projetos escondidos pelo evento chegam como 0 e não aparecem). */
export const describeEventCounts = (event: ProfileEventItem): string => {
  const parts: string[] = [];
  if (event.projectCount > 0) parts.push(formatCount(event.projectCount, "projeto", "projetos"));
  parts.push(formatCount(event.memberCount, "membro", "membros"));
  return parts.join(" · ");
};
