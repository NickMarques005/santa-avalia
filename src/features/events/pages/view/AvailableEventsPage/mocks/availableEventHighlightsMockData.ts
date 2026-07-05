import { AvailableEventsHeaderHighlights } from "../types/availableEventsHighlights.types";

export const mockAvailableEventsHeaderHighlights: AvailableEventsHeaderHighlights =
  {
    inProgress: {
      count: 6,
      openForRegistrationCount: 4,
      vacanciesCount: 2,
      thumbnails: [
        {
          id: "evt-018",
          imageUrl:
            "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=200&q=70",
        },
        {
          id: "evt-019",
          imageUrl:
            "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&q=70",
        },
        {
          id: "evt-020",
          imageUrl:
            "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=200&q=70",
        },
      ],
    },
    startingSoon: {
      count: 3,
      windowDays: 30,
      thumbnails: [
        {
          id: "evt-019",
          imageUrl:
            "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&q=70",
          startDate: "2025-11-28",
        },
        {
          id: "evt-018",
          imageUrl:
            "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=200&q=70",
          startDate: "2025-12-15",
        },
      ],
    },
  };
