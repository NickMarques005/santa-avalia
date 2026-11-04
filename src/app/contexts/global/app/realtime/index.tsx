import { ReactNode } from "react";
import { SocketProvider } from "./SocketContext";
import { EventRoomProvider } from "./EventRoomContext";

export const RealtimeProviderGroup = ({
  children,
}: {
  children: ReactNode;
}) => (
  <SocketProvider>
    <EventRoomProvider>{children}</EventRoomProvider>
  </SocketProvider>
);
