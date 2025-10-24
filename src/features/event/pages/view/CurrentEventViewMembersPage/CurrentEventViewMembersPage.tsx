import React from "react";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import FormGroup from "@/shared/components/form/FormGroup";
import { useCurrentEventView } from "@/features/event/contexts/CurrentEventViewContext/useCurrentEventView";
import styles from "./CurrentEventViewMembersPage.module.scss";
import EventMembersGrid from "../../../components/view/members/EventMembersGrid";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import EventMembersList from "../../../components/view/members/EventMembersList";

const CurrentEventViewMembersPage: React.FC = () => {
    const {
        publicEvent,
        isLoading,
    } = useCurrentEventView();

    const { isTabletSmallDown } = useResponsive();

    if (!publicEvent && isLoading) return null;

    const members = publicEvent?.members ?? [];
    const total = members.length;

    const handleViewMember = (id?: string) => {
        console.log("ver membro", id);
        // navegar para detalhe ou abrir modal
    };

    return (
        <FormCustomWrapper className={styles.wrapper}>
            <FormGroup
                title="Membros"
                groupIcon="LuUsersRound"
                groupIconSize={20}
                hasDivider={true}
                className={styles.group}
                smallContent={
                    <div className={styles.headerSmall}>
                        <small className={styles.totalText}>{total} membro{total !== 1 ? "s" : ""}</small>
                    </div>
                }
            >
                <div className={styles.inner}>
                    {
                        publicEvent &&
                            isTabletSmallDown ? (
                            <EventMembersList
                                organizerIds={publicEvent?.organizerIds || []}
                                members={members}
                                loading={isLoading}
                                virtualize={false}
                                actions={{
                                    onView: handleViewMember,
                                    onAddToEvent: (id) => console.log("add", id),
                                }}
                                itemHeight={90}
                            />
                        ) : (
                            <EventMembersGrid
                                members={members}
                                loading={isLoading}
                                virtualize={false}
                                columnWidth={260}
                                onViewMember={(id) => handleViewMember(id)}
                                organizerIds={publicEvent?.organizerIds || []}
                            />
                        )}
                </div>
            </FormGroup>
        </FormCustomWrapper>
    );
};

export default CurrentEventViewMembersPage;
