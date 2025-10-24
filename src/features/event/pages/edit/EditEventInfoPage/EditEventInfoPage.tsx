import React, { useState } from "react";
import { useCurrentEvent } from "@/features/event/contexts/CurrentEventContext";
import styles from "./EditEventInfoPage.module.scss";
import FormHeader from "@/shared/components/form/FormHeader";
import EditStatusSection from "@/features/event/components/edit/info/EditStatusSection";
import EditBasicInfoSection from "@/features/event/components/edit/info/EditBasicInfoSection";
import EditPeriodSection from "@/features/event/components/edit/info/EditPeriodSection";
import EditLocationSection from "@/features/event/components/edit/info/EditLocationSection";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import ComponentFixedWrapper from "@/shared/components/fixed/ComponentFixedWrapper";

const EditEventInfoPage: React.FC = () => {
    const { currentEvent } = useCurrentEvent();
    const { isTabletSmallDown } = useResponsive();
    const [editing, setEditing] = useState(false);

    if (!currentEvent) {
        return null;
    }

    return (
        <>
            {isTabletSmallDown && (
                <ComponentFixedWrapper position="bottom-right">
                    <IconToggleButton
                        icon="FaPencil"
                        ariaLabel={editing ? "Sair do modo de edição" : "Entrar em modo de edição"}
                        title={editing ? "Sair da edição" : "Editar"}
                        active={editing}
                        onClick={() => setEditing((s) => !s)}
                        size="xl"
                        variant="red-accent"
                        iconSize={22}
                    />
                </ComponentFixedWrapper>
            )}

            <div className={styles.content}>
                <FormHeader
                    title="Informações do Evento"
                    titleRightContent={
                        <>
                            {!isTabletSmallDown && (
                                <IconToggleButton
                                    icon="FaPencil"
                                    ariaLabel={editing ? "Sair do modo de edição" : "Entrar em modo de edição"}
                                    title={editing ? "Sair da edição" : "Editar"}
                                    active={editing}
                                    onClick={() => setEditing((s) => !s)}
                                    size="sm"
                                    variant="default"
                                    iconSize={20}
                                    style={{
                                        marginLeft: "0.5rem"
                                    }}
                                />
                            )}
                        </>
                    }
                />

                <div className={styles.wrapper}>
                    <FormCustomWrapper variant={"outlined"}>
                        <EditStatusSection currentEvent={currentEvent} />
                    </FormCustomWrapper>

                    <FormCustomWrapper variant={"outlined"}>
                        <EditBasicInfoSection currentEvent={currentEvent} />
                    </FormCustomWrapper>

                    <FormCustomWrapper variant={"outlined"}>
                        <EditPeriodSection period={currentEvent.period} />
                    </FormCustomWrapper>

                    <FormCustomWrapper variant={"outlined"}>
                        <EditLocationSection location={currentEvent.location} />
                    </FormCustomWrapper>
                </div>
            </div>
        </>
    );
};

export default EditEventInfoPage;