import { ReactNode } from "react";
import { EventProviderGroup } from "./event";
import { ProfileProviderGroup } from "./profile";
import { NotificationsProviderGroup } from "./notifications";
import ChatProviderGroup from "./chat";
import { EvaluationProviderGroup } from "./evaluation";
import { RealtimeProviderGroup } from "./realtime";

export const AppProviderGroup = ({ children }: { children: ReactNode }) => (
  <RealtimeProviderGroup>
    <EventProviderGroup>
      <EvaluationProviderGroup>
        <ChatProviderGroup>
          <ProfileProviderGroup>
            <NotificationsProviderGroup>{children}</NotificationsProviderGroup>
          </ProfileProviderGroup>
        </ChatProviderGroup>
      </EvaluationProviderGroup>
    </EventProviderGroup>
  </RealtimeProviderGroup>
);
