export interface LocationPickerValue {
  lat: number;
  lng: number;
}

export interface LocationPickerProps {
  value: LocationPickerValue | null;
  onChange: (value: LocationPickerValue) => void;
  // chamado com o endereço reverso-geocodificado sempre que o switch "definir
  // endereço pelo mapa" está ligado e resolve algo — e com undefined assim que
  // o switch é desligado (ou o ponto some), pra quem consome saber que deve
  // parar de aplicar/limpar o que já tinha aplicado. Decidir o que fazer com
  // isso (setValue num form, guardar num payload, ignorar) é responsabilidade
  // de quem usa o LocationPicker, não dele.
  onAddressResolved?: (address: string | undefined) => void;
  defaultCenter?: LocationPickerValue;
  height?: string;
  className?: string;
}
