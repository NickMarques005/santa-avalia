import { mockProfileUsers } from "@/shared/mocks/profileUsersMockData";
import { AppUser } from "@/features/user/types/user.types";

interface UseViewedProfileUsernameHandlingParams {
  username: string;
  signal?: AbortSignal;
}

export const useViewedProfileUsernameHandling = ({
  username,
  signal,
}: UseViewedProfileUsernameHandlingParams) => {
  const fetchUserByUsername = async (): Promise<AppUser | null> => {
    // simula delay/aborto
    await new Promise((r) => setTimeout(r, 450));
    if (signal?.aborted) throw new DOMException("aborted", "AbortError");

    const found = mockProfileUsers.find(
      (u) => (u.username || "").toLowerCase() === username.toLowerCase()
    );
    return found ?? null;
  };

  return {
    fetchUserByUsername,
  };
};
