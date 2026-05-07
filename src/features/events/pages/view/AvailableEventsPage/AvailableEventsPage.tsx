import { useState, useMemo } from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./AvailableEventsPage.module.scss";
import { mockAvailableEvents } from "@/shared/mocks/availableEventsMockData";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import AvailableEventsHeader from "./components/AvailableEventsHeader";
import AvailableEventsControls from "./components/AvailableEventsControls";
import AvailableEventsList from "./components/AvailableEventsList";
import { useEventViewSelection } from "./hooks/useEventViewSelection";
import {
  FaCircleCheck,
  FaClock,
  FaGlobe,
  FaPenToSquare,
} from "react-icons/fa6";
import { CategoryItem } from "@/shared/types/controls/category.types";

const AvailableEventsPage: React.FC = () => {
  const { handleSelectEvent } = useEventViewSelection();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isLoading] = useState(false);

  const categories: CategoryItem[] = useMemo(
    () => [
      {
        label: "Todos",
        value: "all",
        icon: FaGlobe,
      },
      {
        label: "Pendentes",
        value: "pending",
        icon: FaClock,
      },
      {
        label: "Publicados",
        value: "published",
        icon: FaCircleCheck,
      },
      {
        label: "Rascunhos",
        value: "draft",
        icon: FaPenToSquare,
      },
    ],
    [],
  );

  // Filtrar eventos baseado na busca e categoria
  const filteredEvents = useMemo(() => {
    let events: AcademicEvent[] = [...mockAvailableEvents];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      events = events.filter(
        (ev) =>
          String(ev.name ?? "")
            .toLowerCase()
            .includes(q) ||
          String(ev.description ?? "")
            .toLowerCase()
            .includes(q),
      );
    }
    if (selectedCategory === "published") {
      events = events.filter((ev) => ev.isPublished);
    } else if (selectedCategory === "draft") {
      events = events.filter((ev) => !ev.isPublished);
    }
    return events;
  }, [searchQuery, selectedCategory]);

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.eventsContainer}>
          <AvailableEventsHeader
            title="Eventos Disponíveis"
            subtitle="Explore e participe dos eventos acadêmicos"
            statValue={filteredEvents.length}
          />

          <div className={styles.contentBox}>
            <AvailableEventsControls
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              filteredCount={filteredEvents.length}
            />

            <AvailableEventsList
              events={filteredEvents}
              isLoading={isLoading}
              onSelectEvent={handleSelectEvent}
              isFilterActive={
                selectedCategory !== "all" || Boolean(searchQuery)
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AvailableEventsPage;
