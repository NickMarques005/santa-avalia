import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { SocketContext, type AppSocket } from "./SocketContext";
import { useUser } from "@/app/contexts/global/user/UserContext";

const SOCKET_URL = import.meta.env.VITE_SERVER_URL as string;

interface SocketProviderProps {
  children: React.ReactNode;
}

export const SocketProvider = ({ children }: SocketProviderProps) => {
  const { user } = useUser();
  const [socket, setSocket] = useState<AppSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.uid) return;

    const newSocket: AppSocket = io(SOCKET_URL, {
      withCredentials: true, // envia cookie HTTPOnly para autenticação
      transports: ["websocket", "polling"],
      reconnectionDelay: 1000,
      reconnectionDelayMax: 10000,
      reconnectionAttempts: 5,
    });

    // Define o socket antes de registrar handlers (eventos são assíncronos)
    setSocket(newSocket);

    newSocket.on("connect", () => {
      setIsConnected(true);
      setConnectionError(null);
    });

    newSocket.on("disconnect", () => setIsConnected(false));

    newSocket.on("connect_error", (err) => {
      setConnectionError(err.message);
      setIsConnected(false);
    });

    return () => {
      newSocket.disconnect();
      setSocket(null);
      setIsConnected(false);
    };
  }, [user?.uid]);

  return (
    <SocketContext.Provider value={{ socket, isConnected, connectionError }}>
      {children}
    </SocketContext.Provider>
  );
};
