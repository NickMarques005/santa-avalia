import { UserSessionDeviceType } from "@/features/user/types/session.types";

export interface UserSessionIconProps {
  deviceType: UserSessionDeviceType;
  // Sessão atual: fundo tonal da cor primária.
  highlighted?: boolean;
}
