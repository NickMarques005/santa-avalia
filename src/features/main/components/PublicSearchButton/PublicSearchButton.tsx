import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LuCalendarDays, LuSearch } from "react-icons/lu";
import { RiFolderOpenFill } from "react-icons/ri";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import usePublicSearch, { PUBLIC_SEARCH_MIN_CHARS } from "@/features/main/hooks/usePublicSearch";
import styles from "./PublicSearchButton.module.scss";

/** Lupa do header público: popover com campo de busca e resultados agrupados (eventos e projetos públicos). */
const PublicSearchButton: React.FC = () => {
  const [value, setValue] = useState("");
  const trimmed = value.trim();
  const query = useDebouncedValue(trimmed, 300);
  const { isOpen, toggle, close, triggerRef } = useGenericToggle(false, "public-search-button");
  const { data, isFetching } = usePublicSearch(query);

  const isTyping = trimmed.length >= PUBLIC_SEARCH_MIN_CHARS;
  const events = isTyping ? (data?.events ?? []) : [];
  const projects = isTyping ? (data?.projects ?? []) : [];
  const hasResults = events.length + projects.length > 0;
  const settled = isTyping && query === trimmed && !isFetching;

  const handleNavigate = () => {
    close();
    setValue("");
  };

  return (
    <>
      <button
        type="button"
        ref={triggerRef as React.RefObject<HTMLButtonElement>}
        className={styles.button}
        onClick={toggle}
        aria-label="Buscar eventos e projetos"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <LuSearch size={18} aria-hidden />
      </button>

      <BasePopover
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        placement="bottom-end"
        maxWidth={360}
        className={styles.popover}
      >
        <div className={styles.inputRow}>
          <LuSearch size={16} aria-hidden />
          <input
            autoFocus
            type="search"
            className={styles.input}
            value={value}
            maxLength={100}
            placeholder="Buscar eventos e projetos"
            aria-label="Buscar eventos e projetos"
            onChange={(event) => setValue(event.target.value)}
          />
        </div>

        <div className={styles.results} aria-live="polite">
          {!isTyping && (
            <p className={styles.hint}>Digite ao menos {PUBLIC_SEARCH_MIN_CHARS} letras.</p>
          )}
          {isTyping && !hasResults && (
            <p className={styles.hint}>{settled ? "Nenhum resultado encontrado." : "Buscando…"}</p>
          )}

          {events.length > 0 && (
            <section>
              <h2 className={styles.group}>Eventos</h2>
              {events.map((event) => (
                <Link
                  key={event.id}
                  to={eventViewPath(event.slug)}
                  className={styles.item}
                  onClick={handleNavigate}
                >
                  <AvatarWrap
                    src={event.imageUrl}
                    alt={event.name}
                    icon={LuCalendarDays}
                    shape="rounded"
                    size={36}
                  />
                  <span className={styles.text}>
                    <span className={styles.name}>{event.name}</span>
                    {event.locationName && <span className={styles.meta}>{event.locationName}</span>}
                  </span>
                </Link>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h2 className={styles.group}>Projetos</h2>
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to={projectViewPath(project.slug)}
                  className={styles.item}
                  onClick={handleNavigate}
                >
                  <AvatarWrap
                    src={project.avatarUrl}
                    alt={project.name}
                    icon={RiFolderOpenFill}
                    shape="rounded"
                    size={36}
                  />
                  <span className={styles.text}>
                    <span className={styles.name}>{project.name}</span>
                    <span className={styles.meta}>{project.eventName}</span>
                  </span>
                </Link>
              ))}
            </section>
          )}
        </div>
      </BasePopover>
    </>
  );
};

export default PublicSearchButton;
