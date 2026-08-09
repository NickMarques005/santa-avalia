import { ReactNode } from "react";
import { EventProviderGroup } from "./event";
import { ProfileProviderGroup } from "./profile";
import { NotificationsProviderGroup } from "./notifications";
import { EvaluationProviderGroup } from "./evaluation";
import { RealtimeProviderGroup } from "./realtime";

export const AppProviderGroup = ({ children }: { children: ReactNode }) => (
  <RealtimeProviderGroup>
    <EventProviderGroup>
      <EvaluationProviderGroup>
        <ProfileProviderGroup>
          <NotificationsProviderGroup>{children}</NotificationsProviderGroup>
        </ProfileProviderGroup>
      </EvaluationProviderGroup>
    </EventProviderGroup>
  </RealtimeProviderGroup>
);
