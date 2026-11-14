import type { AppUser, UserData } from "@/features/user/types/user.types";

/** A linha é a conta do admin logado? Ela nunca vai para a lixeira (o backend recusa com CANNOT_TRASH_SELF). */
export const isSelfUser = (user: Pick<AppUser, "id" | "email">, me: Pick<UserData, "id" | "email"> | null | undefined) =>
  !!me && (user.id === me.id || (!!user.email && user.email === me.email));
