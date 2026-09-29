export interface EventLocationFormSectionProps {
  // exibe inputs numéricos de latitude/longitude — usado pelo EventInfoEditFloatingPanel,
  // omitido no CreateEventFloatingPanel (mantém o comportamento atual, só nome+endereço)
  showCoordinates?: boolean;
}

// Shape mínimo de campos que este componente lê via useFormContext — tanto
// CreateEventFormValues quanto EditEventInfoFormValues satisfazem esse shape
// (localSchema é reaproveitado nos dois), o que permite usar o mesmo componente
// nos dois formulários sem duplicar UI.
export interface EventLocationFormFields {
  locationName?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}
