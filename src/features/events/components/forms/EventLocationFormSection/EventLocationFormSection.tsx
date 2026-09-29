import React, { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import LocationPicker from "@/shared/components/media/map/LocationPicker";
import type { LocationPickerValue } from "@/shared/components/media/map/LocationPicker";
import { MdLocationOn, MdMeetingRoom, MdMyLocation, MdMap } from "react-icons/md";
import styles from "./EventLocationFormSection.module.scss";
import { EventLocationFormFields, EventLocationFormSectionProps } from "./types";

const EventLocationFormSection: React.FC<EventLocationFormSectionProps> = ({
  showCoordinates = false,
}) => {
  const { control, watch, setValue } = useFormContext<EventLocationFormFields>();
  const [isMapOpen, setIsMapOpen] = useState(false);

  const latitude = watch("latitude");
  const longitude = watch("longitude");
  const address = watch("address");
  const mapValue: LocationPickerValue | null =
    typeof latitude === "number" && typeof longitude === "number"
      ? { lat: latitude, lng: longitude }
      : null;

  const isLocationNameRequired = Boolean(address) || latitude != null || longitude != null;

  // shouldValidate só no segundo setValue: como os dois campos entram juntos
  // (refine exige latitude+longitude juntas), validar já no primeiro rodava
  // o resolver contra um estado intermediário com só um dos dois setado,
  // acusando erro à toa antes do segundo setValue completar o par.
  const handleMapChange = (next: LocationPickerValue) => {
    setValue("latitude", next.lat, { shouldDirty: true });
    setValue("longitude", next.lng, { shouldDirty: true, shouldValidate: true });
  };

  // Só chega aqui quando o switch "definir endereço pelo mapa" (dentro do
  // LocationPicker) está ligado — undefined quando ele é desligado, e nesse
  // caso não mexemos no campo (deixa o que já estava, digitado ou não).
  const handleMapAddressResolved = (resolvedAddress: string | undefined) => {
    if (!resolvedAddress) return;
    setValue("address", resolvedAddress, { shouldDirty: true, shouldValidate: true });
  };

  return (
    <ContentSection
      title="Localidade"
      description="Informe o nome do local e o endereço de onde ocorrerá seu evento."
      contentClassName={styles.content}
    >
      <Controller
        control={control}
        name="locationName"
        render={({ field, fieldState }) => (
          <FormInputField
            id="locationName"
            autoComplete="organization"
            theme={"default"}
            value={field.value || ""}
            onChange={(e) => field.onChange(e?.target?.value ?? e)}
            onBlur={field.onBlur}
            placeholder="Ex.: Auditório A"
            showTitle={true}
            title={"Nome do Local"}
            maxWidth={"55%"}
            leftIcon={MdMeetingRoom}
            iconColor="#999"
            required={isLocationNameRequired}
            showErrorBalloon={false}
            errorMessage={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="address"
        render={({ field, fieldState }) => (
          <FormInputField
            id="address"
            theme={"default"}
            autoComplete="street-address"
            value={field.value || ""}
            onChange={(e) => field.onChange(e?.target?.value ?? e)}
            onBlur={field.onBlur}
            placeholder="Rua, número, bairro, cidade"
            showTitle={true}
            title={"Endereço"}
            maxWidth={"25rem"}
            leftIcon={MdLocationOn}
            iconColor="#999"
            errorMessage={fieldState.error?.message}
          />
        )}
      />

      {showCoordinates && (
        <div className={styles.coordinatesRow}>
          <Controller
            control={control}
            name="latitude"
            render={({ field, fieldState }) => (
              <FormInputField
                id="latitude"
                type="number"
                step="any"
                theme={"default"}
                value={field.value ?? ""}
                onChange={(e) => {
                  const raw = e.target.value;
                  field.onChange(raw === "" ? null : Number(raw));
                }}
                onBlur={field.onBlur}
                placeholder="-23.5505"
                showTitle={true}
                title={"Latitude"}
                maxWidth={"12rem"}
                leftIcon={MdMyLocation}
                iconColor="#999"
                errorMessage={fieldState.error?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="longitude"
            render={({ field, fieldState }) => (
              <FormInputField
                id="longitude"
                type="number"
                step="any"
                theme={"default"}
                value={field.value ?? ""}
                onChange={(e) => {
                  const raw = e.target.value;
                  field.onChange(raw === "" ? null : Number(raw));
                }}
                onBlur={field.onBlur}
                placeholder="-46.6333"
                showTitle={true}
                title={"Longitude"}
                maxWidth={"12rem"}
                leftIcon={MdMyLocation}
                iconColor="#999"
                errorMessage={fieldState.error?.message}
              />
            )}
          />

          <Button
            type="button"
            variant="outline"
            scheme="neutral"
            size="sm"
            leftIcon={MdMap}
            onClick={() => setIsMapOpen((prev) => !prev)}
            className={styles.mapToggleButton}
          >
            {isMapOpen ? "Ocultar mapa" : "Selecionar no mapa"}
          </Button>
        </div>
      )}

      {showCoordinates && isMapOpen && (
        <LocationPicker
          value={mapValue}
          onChange={handleMapChange}
          onAddressResolved={handleMapAddressResolved}
          height="260px"
        />
      )}
    </ContentSection>
  );
};

export default EventLocationFormSection;
