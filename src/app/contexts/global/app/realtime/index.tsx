import { ReactNode } from "react";
import { SocketProvider } from "./SocketContext";

export const RealtimeProviderGroup = ({
  children,
}: {
  children: ReactNode;
}) => <SocketProvider>{children}</SocketProvider>;
