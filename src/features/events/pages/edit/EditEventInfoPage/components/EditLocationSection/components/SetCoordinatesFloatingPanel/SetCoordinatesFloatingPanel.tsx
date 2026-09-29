import React, { useEffect, useState } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import LocationPicker from "@/shared/components/media/map/LocationPicker";
import type { LocationPickerValue } from "@/shared/components/media/map/LocationPicker";
import { MdMyLocation } from "react-icons/md";
import styles from "./SetCoordinatesFloatingPanel.module.scss";
import type { SetCoordinatesFloatingPanelProps } from "./types";
import { useSetCoordinatesHandler } from "./hooks/useSetCoordinatesHandler";

const toValue = (
  lat?: number | null,
  lng?: number | null,
): LocationPickerValue | null =>
  typeof lat === "number" && typeof lng === "number" ? { lat, lng } : null;

const SetCoordinatesFloatingPanel: React.FC<
  SetCoordinatesFloatingPanelProps
> = ({ isOpen, onClose, eventId, initialLat, initialLng }) => {
  const initialValue = toValue(initialLat, initialLng);
  const [value, setValue] = useState<LocationPickerValue | null>(initialValue);
  // endereço reverso-geocodificado a partir do mapa — só chega aqui quando o
  // switch "definir endereço pelo mapa" (dentro do LocationPicker) está
  // ligado; undefined quando desligado, então não entra no payload do save.
  const [address, setAddress] = useState<string | undefined>();

  // reseta pro valor atual do evento toda vez que o painel reabre — evita
  // reabrir com um ponto (ou endereço pendente) descartado de uma sessão
  // anterior sem salvar
  useEffect(() => {
    if (isOpen) {
      setValue(toValue(initialLat, initialLng));
      setAddress(undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const { handleSave, isSaving } = useSetCoordinatesHandler({
    eventId,
    value,
    address,
    onSaved: onClose,
  });

  const coordsUnchanged =
    !!value &&
    !!initialValue &&
    value.lat === initialValue.lat &&
    value.lng === initialValue.lng;
  // com endereço pendente pra aplicar, tem o que salvar mesmo se o ponto em
  // si não mudou (ex: reabriu, ligou o switch, não mexeu no pino)
  const isUnchanged = coordsUnchanged && !address;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      height="100%"
      contentClassName={styles.customContentPanel}
    >
      <div className={styles.panelInner}>
        <FloatingPanelHeader
          title="Definir coordenadas"
          subtitle="Busque um endereço, use sua localização atual ou clique no mapa para marcar o ponto exato do evento. Ative a opção abaixo do mapa para também salvar o endereço encontrado."
          onClose={onClose}
          icon={MdMyLocation}
        />

        <FloatingPanelContent>
          <LocationPicker
            value={value}
            onChange={setValue}
            onAddressResolved={setAddress}
            height="320px"
          />
        </FloatingPanelContent>

        <div className={styles.actionsContainer}>
          <Button scheme="neutral" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            leftIcon={MdMyLocation}
            onClick={handleSave}
            disabled={!value || isUnchanged}
            loading={isSaving}
          >
            Salvar coordenadas
          </Button>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default SetCoordinatesFloatingPanel;
