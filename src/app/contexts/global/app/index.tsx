import { ReactNode } from "react";
import { EventProviderGroup } from "./event";
import { FormProviderGroup } from "./form";
import { ProfileProviderGroup } from "./profile";
import { NotificationsProviderGroup } from "./notifications";
import { EvaluationProviderGroup } from "./evaluation";
import { RealtimeProviderGroup } from "./realtime";
import { ReportProviderGroup } from "./report";

export const AppProviderGroup = ({ children }: { children: ReactNode }) => (
  <RealtimeProviderGroup>
    <EventProviderGroup>
      <FormProviderGroup>
        <EvaluationProviderGroup>
          <ProfileProviderGroup>
            <NotificationsProviderGroup>
              <ReportProviderGroup>{children}</ReportProviderGroup>
            </NotificationsProviderGroup>
          </ProfileProviderGroup>
        </EvaluationProviderGroup>
      </FormProviderGroup>
    </EventProviderGroup>
  </RealtimeProviderGroup>
);
