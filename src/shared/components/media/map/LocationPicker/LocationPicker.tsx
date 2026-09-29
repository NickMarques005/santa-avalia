import { useEffect, useState } from "react";
import { MdMyLocation, MdSearch } from "react-icons/md";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import LocationPickerMap from "../LocationPickerMap";
import LocationResultsList from "./components/LocationResultsList";
import { useAddressSearch } from "@/shared/hooks/geo/useAddressSearch";
import { useCurrentGeolocation } from "@/shared/hooks/geo/useCurrentGeolocation";
import { useReverseGeocode } from "@/shared/hooks/geo/useReverseGeocode";
import styles from "./LocationPicker.module.scss";
import type { LocationPickerProps } from "./types";

// Brasília — só usado como enquadramento inicial quando ainda não há nenhum
// ponto definido nem defaultCenter explícito; assim que o usuário busca,
// geolocaliza ou clica no mapa, o valor real assume.
const FALLBACK_CENTER = { lat: -15.7801, lng: -47.9292 };
const ZOOM_WITH_POINT = 15;
const ZOOM_NO_POINT = 4;

const LocationPicker: React.FC<LocationPickerProps> = ({
  value,
  onChange,
  onAddressResolved,
  defaultCenter = FALLBACK_CENTER,
  height = "280px",
  className,
}) => {
  const [query, setQuery] = useState("");
  const { results, isSearching } = useAddressSearch(query);
  const { locate, isLocating } = useCurrentGeolocation();
  const [syncAddress, setSyncAddress] = useState(false);

  const point = value ?? defaultCenter;
  const zoom = value ? ZOOM_WITH_POINT : ZOOM_NO_POINT;

  // só resolve endereço reverso pra um ponto que o usuário de fato escolheu —
  // não pro defaultCenter (Brasília) usado só de enquadramento inicial.
  const { address, isResolving } = useReverseGeocode(
    value?.lat ?? null,
    value?.lng ?? null,
  );

  // reporta pro consumidor só quando o switch está ligado — desligou, avisa
  // com undefined pra quem consome parar de aplicar (ou limpar o que já tinha
  // aplicado), sem o LocationPicker precisar saber onde isso é usado.
  useEffect(() => {
    onAddressResolved?.(syncAddress ? (address ?? undefined) : undefined);
  }, [syncAddress, address, onAddressResolved]);

  const handleSelectResult = (lat: number, lng: number) => {
    onChange({ lat, lng });
    setQuery("");
  };

  const handleUseCurrentLocation = async () => {
    const coords = await locate();
    if (coords) onChange(coords);
  };

  const showResults = query.trim().length >= 3;

  return (
    <div className={`${styles.wrapper} ${className ?? ""}`}>
      <div className={styles.searchRow}>
        <FormInputField
          id="location-picker-search"
          theme="default"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar endereço..."
          leftIcon={MdSearch}
          iconColor="#999"
          radius={"pill"}
        />
        <MuiTooltip title="Usar minha localização atual" arrow placement="top">
          <Button
            type="button"
            variant="outline"
            scheme="neutral"
            size="md"
            leftIcon={MdMyLocation}
            onClick={handleUseCurrentLocation}
            loading={isLocating}
            iconOnly
            aria-label="Usar minha localização atual"
          />
        </MuiTooltip>
      </div>

      {showResults && (
        <LocationResultsList
          results={results}
          isSearching={isSearching}
          onSelect={handleSelectResult}
        />
      )}

      <LocationPickerMap
        lat={point.lat}
        lng={point.lng}
        zoom={zoom}
        height={height}
        onChange={(lat, lng) => onChange({ lat, lng })}
      />

      {value && (
        <div className={styles.addressSyncRow}>
          <MuiSwitchButton
            checked={syncAddress}
            onChange={(_, checked) => setSyncAddress(checked)}
            size="small"
            aria-label="Definir endereço a partir do mapa"
          />
          <div className={styles.addressSyncText}>
            <span className={styles.addressSyncLabel}>
              Definir endereço a partir do mapa
            </span>
            <span className={styles.addressPreview}>
              {isResolving
                ? "Buscando endereço..."
                : (address ?? "Endereço não encontrado para este ponto.")}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationPicker;
