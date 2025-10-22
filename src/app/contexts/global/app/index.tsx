import { ReactNode } from "react";
import { EventProviderGroup } from "./event";
import { ProfileProviderGroup } from "./profile";
import { NotificationsProviderGroup } from "./notifications";
import ChatProviderGroup from "./chat";
import { EvaluationProviderGroup } from "./evaluation";

export const AppProviderGroup = ({ children }: { children: ReactNode }) => (
    <EventProviderGroup>
        <EvaluationProviderGroup>
            <ChatProviderGroup>
                <ProfileProviderGroup>
                    <NotificationsProviderGroup>
                        {children}
                    </NotificationsProviderGroup>
                </ProfileProviderGroup>
            </ChatProviderGroup>
        </EvaluationProviderGroup>
    </EventProviderGroup>
);