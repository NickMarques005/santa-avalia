export interface SetCoordinatesFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  initialLat?: number | null;
  initialLng?: number | null;
}
