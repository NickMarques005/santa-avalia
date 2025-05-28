// src/providers/session/SessionStorageProvider.tsx
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

type SessionStorageContextType = {
    getItem: (key: string) => string | null;
    setItem: (key: string, value: string) => void;
    removeItem: (key: string) => void;
    clear: () => void;
    sessionState: Record<string, string | null>;
};

const SessionStorageContext = createContext<SessionStorageContextType | undefined>(undefined);

interface SessionStorageProviderProps {
    children: ReactNode;
}

export const SessionStorageProvider = ({ children }: SessionStorageProviderProps) => {
    const [sessionState, setSessionState] = useState<Record<string, string | null>>({});

    useEffect(() => {
        const keys = Object.keys(sessionStorage);
        const initialState: Record<string, string | null> = {};
        keys.forEach((key) => {
            initialState[key] = sessionStorage.getItem(key);
        });
        setSessionState(initialState);
    }, []);

    const setItem = (key: string, value: string) => {
        sessionStorage.setItem(key, value);
        setSessionState((prev) => ({ ...prev, [key]: value }));
    };

    const getItem = (key: string) => {
        return sessionStorage.getItem(key);
    };

    const removeItem = (key: string) => {
        sessionStorage.removeItem(key);
        setSessionState((prev) => {
            const updated = { ...prev };
            delete updated[key];
            return updated;
        });
    };

    const clear = () => {
        sessionStorage.clear();
        setSessionState({});
    };

    return (
        <SessionStorageContext.Provider
            value={{
                getItem,
                setItem,
                removeItem,
                clear,
                sessionState,
            }}
        >
            {children}
        </SessionStorageContext.Provider>
    );
};

export const useSessionStorage = (): SessionStorageContextType => {
    const context = useContext(SessionStorageContext);
    if (!context) {
        throw new Error("useSessionStorage não pode ser usado fora de SessionStorageProvider");
    }
    return context;
};
