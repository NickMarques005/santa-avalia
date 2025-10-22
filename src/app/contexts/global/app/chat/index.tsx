import { ReactNode } from "react";
import { EventGroupChatProvider } from "./EventGroupChatContext";
import { ChatMessageProvider } from "./ChatMessageContext";
import { ChatInternalNavigationProvider } from "./ChatInternalNavigationContext";

const ChatProviderGroup = ({ children }: { children: ReactNode }) => (
  <EventGroupChatProvider>
    <ChatMessageProvider>
      <ChatInternalNavigationProvider>
        {children}
      </ChatInternalNavigationProvider>
    </ChatMessageProvider>
  </EventGroupChatProvider>
);

export default ChatProviderGroup;
