import { AppUser } from "@/shared/types/user/user.types";

export interface SearchMemberOptionProps {
  user: AppUser;
  onAdd?: (user: AppUser) => void;
  excluded?: boolean;
}