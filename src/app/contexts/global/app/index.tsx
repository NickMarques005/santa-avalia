import { ReactNode } from "react";
import { EventProviderGroup } from "./event";
import { FormProviderGroup } from "./form";
import { NotificationsProviderGroup } from "./notifications";
import { EvaluationProviderGroup } from "./evaluation";
import { RealtimeProviderGroup } from "./realtime";
import { ReportProviderGroup } from "./report";

export const AppProviderGroup = ({ children }: { children: ReactNode }) => (
  <RealtimeProviderGroup>
    <EventProviderGroup>
      <FormProviderGroup>
        <EvaluationProviderGroup>
          <NotificationsProviderGroup>
            <ReportProviderGroup>{children}</ReportProviderGroup>
          </NotificationsProviderGroup>
        </EvaluationProviderGroup>
      </FormProviderGroup>
    </EventProviderGroup>
  </RealtimeProviderGroup>
);
