export interface HighlightEventThumbnail {
  id: string;
  imageUrl?: string | null;
}

export interface StartingSoonEventThumbnail extends HighlightEventThumbnail {
  startDate: string;
}

export interface InProgressEventsHighlight {
  count: number;
  openForRegistrationCount: number;
  vacanciesCount: number;
  thumbnails: HighlightEventThumbnail[];
}

export interface StartingSoonEventsHighlight {
  count: number;
  windowDays: number;
  thumbnails: StartingSoonEventThumbnail[];
}

export interface AvailableEventsHeaderHighlights {
  inProgress: InProgressEventsHighlight;
  startingSoon: StartingSoonEventsHighlight;
}
