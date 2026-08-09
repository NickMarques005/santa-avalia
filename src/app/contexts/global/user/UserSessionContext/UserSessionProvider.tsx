import { ReactNode, useState, useCallback } from "react";
import { UserSessionContext } from "./UserSessionContext";
import { useSettingsUserSessionService } from "@/shared/hooks/api/settings/useSettingsUserSessionService";
import { UserSession } from "@/features/user/types/session.types";
import { useLoading } from "@/shared/hooks/loading/useLoading";

export const UserSessionProvider = ({ children }: { children: ReactNode }) => {
    const [userSessions, setUserSessions] = useState<UserSession[] | null>(null);
    const loadingSessions = useLoading(false);

    const { getSessions } = useSettingsUserSessionService();

    const fetchUserSessions = useCallback(async () => {
        try {
            loadingSessions.setLoading(true);
            const result = await getSessions.refetch();
            if (result.isSuccess) {
                if (result.data.data)
                    setUserSessions(result.data.data);
            }
        }
        catch (err)
        {
            console.error("Houve um erro ao buscar as sessões do usuário: ", err);
        }
        finally {
            loadingSessions.setLoading(false);
        }
    }, [getSessions, loadingSessions]);

    return (
        <UserSessionContext.Provider
            value={{
                userSessions,
                fetchUserSessions,
                loadingSessions,
            }}
        >
            {children}
        </UserSessionContext.Provider>
    );
};