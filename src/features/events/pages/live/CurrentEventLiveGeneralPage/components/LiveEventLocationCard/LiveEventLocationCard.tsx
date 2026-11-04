import React from "react";
import { LuCopy, LuMap, LuMapPin, LuNavigation } from "react-icons/lu";
import { TbMapPin } from "react-icons/tb";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import CustomMapPreview from "@/shared/components/media/map/CustomMapPreview/CustomMapPreview";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import type { EventLocation } from "@/features/events/types/event.structure.types";
import styles from "./LiveEventLocationCard.module.scss";

interface LiveEventLocationCardProps {
  location: EventLocation;
}

// Destino pelas coordenadas (exatas) e, na falta delas, pelo endereço em texto.
const buildDestination = ({ latitude, longitude, address, name }: EventLocation): string | null => {
  if (typeof latitude === "number" && typeof longitude === "number") return `${latitude},${longitude}`;
  const text = address ?? name;
  return text ? encodeURIComponent(text) : null;
};

const LiveEventLocationCard: React.FC<LiveEventLocationCardProps> = ({ location }) => {
  const { copy } = useCopyToClipboard();
  const { show } = useInfoToast();

  const { latitude, longitude, name, address } = location;
  const hasCoords = typeof latitude === "number" && typeof longitude === "number";
  const destination = buildDestination(location);
  const textToCopy = address ?? name;

  const handleCopy = async () => {
    if (!textToCopy) return;
    const ok = await copy(textToCopy);
    show(ok ? "Endereço copiado." : "Não foi possível copiar o endereço.");
  };

  return (
    <PageSectionCard title="Localização do Evento" icon={TbMapPin} iconSize={18} className={styles.card}>
      <div className={styles.content}>
        {hasCoords && (
          <div className={styles.map}>
            <CustomMapPreview
              lat={latitude}
              lng={longitude}
              zoom={14}
              height="100%"
              className={styles.mapPreview}
              markerColor="#e22948"
            />
          </div>
        )}

        {(name || address) && (
          <div className={styles.address}>
            <span className={styles.addressIcon} aria-hidden="true">
              <LuMapPin size={18} />
            </span>
            <div className={styles.addressText}>
              <span className={styles.addressName}>{name ?? address}</span>
              {name && address && <span className={styles.addressLine}>{address}</span>}
            </div>
          </div>
        )}

        <div className={styles.actions}>
          {destination && (
            <>
              <a
                className={styles.action}
                href={`https://www.google.com/maps/search/?api=1&query=${destination}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LuMap size={16} aria-hidden="true" />
                Abrir no Maps
              </a>
              <a
                className={styles.action}
                href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LuNavigation size={16} aria-hidden="true" />
                Traçar rota
              </a>
            </>
          )}
          {textToCopy && (
            <button type="button" className={styles.action} onClick={handleCopy}>
              <LuCopy size={16} aria-hidden="true" />
              Copiar endereço
            </button>
          )}
        </div>
      </div>
    </PageSectionCard>
  );
};

export default LiveEventLocationCard;
