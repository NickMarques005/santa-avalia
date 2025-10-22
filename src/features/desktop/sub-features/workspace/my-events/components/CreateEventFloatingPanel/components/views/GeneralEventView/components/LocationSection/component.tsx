import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormSection from "@/shared/components/form/FormSection";
import FormRow from "@/shared/components/form/FormRow";
import FormInputField from "@/shared/components/input/FormInputField";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

const LocalSection: React.FC = () => {
    const { control } = useFormContext<CreateEventFormValues>();

    return (
        <FormSection title="Localidade" description="Informe o nome do local e o endereço de onde ocorrerá seu evento.">
            <FormRow cols={2}>
                <Controller
                    control={control}
                    name="locationName"
                    render={({ field }) => (
                        <FormInputField
                            id="locationName"
                            autoComplete="organization"
                            theme={"form"}
                            value={field.value || ""}
                            onChange={(e) => field.onChange((e)?.target?.value ?? e)}
                            placeholder="Ex.: Auditório A"
                            showTitle={true}
                            title={"Nome do Local"}
                            maxWidth={"55%"}
                            iconLeftName="MdMeetingRoom"
                            iconColor="#999"
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="address"
                    render={({ field }) => (
                        <FormInputField
                            id="address"
                            theme={"form"}
                            autoComplete="street-address"
                            value={field.value || ""}
                            onChange={(e) => field.onChange((e)?.target?.value ?? e)}
                            placeholder="Rua, número, bairro, cidade"
                            showTitle={true}
                            title={"Endereço"}
                            maxWidth={"25rem"}
                            iconLeftName="MdLocationOn"
                            iconColor="#999"
                        />
                    )}
                />
            </FormRow>
        </FormSection>
    );
};

export default LocalSection;