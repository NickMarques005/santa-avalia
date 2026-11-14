import React, { useState } from "react";
import clsx from "clsx";
import { LuCalendarDays, LuSearch } from "react-icons/lu";
import { RiFolderOpenFill } from "react-icons/ri";
import HeaderSearchPopover from "@/shared/components/overlay/popover/HeaderSearchPopover";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import usePublicSearch, { PUBLIC_SEARCH_MIN_CHARS } from "@/features/main/hooks/usePublicSearch";
import styles from "./PublicSearchButton.module.scss";

/** Lupa do header público: popover com campo de busca e resultados agrupados (eventos e projetos públicos). */
interface PublicSearchButtonProps {
  /** "dark" = header transparente da MainPage; "light" = header sólido (MainHeader). */
  scheme?: "dark" | "light";
}

const PublicSearchButton: React.FC<PublicSearchButtonProps> = ({ scheme = "dark" }) => {
  const [value, setValue] = useState("");
  const query = useDebouncedValue(value.trim(), 300);
  const { isOpen, toggle, close, triggerRef } = useGenericToggle(false, "public-search-button");
  const { data, isFetching, isError, refetch } = usePublicSearch(query);

  const groups = [
    {
      key: "events",
      title: "Eventos",
      items: (data?.events ?? []).map((event) => ({
        id: event.id,
        to: eventViewPath(event.slug),
        name: event.name,
        meta: event.locationName,
        imageUrl: event.imageUrl,
        icon: LuCalendarDays,
      })),
    },
    {
      key: "projects",
      title: "Projetos",
      items: (data?.projects ?? []).map((project) => ({
        id: project.id,
        to: projectViewPath(project.slug),
        name: project.name,
        meta: project.eventName,
        imageUrl: project.avatarUrl,
        icon: RiFolderOpenFill,
      })),
    },
  ];

  return (
    <>
      <button
        type="button"
        ref={triggerRef as React.RefObject<HTMLButtonElement>}
        className={clsx(styles.button, scheme === "light" && styles.buttonLight)}
        onClick={toggle}
        aria-label="Buscar eventos e projetos"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <LuSearch size={18} aria-hidden />
      </button>

      <HeaderSearchPopover
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        value={value}
        onChange={setValue}
        query={query}
        minChars={PUBLIC_SEARCH_MIN_CHARS}
        groups={groups}
        isFetching={isFetching}
        isError={isError}
        onRetry={() => refetch()}
        placeholder="Buscar eventos e projetos"
        idleDescription="Encontre eventos e projetos públicos pelo nome."
      />
    </>
  );
};

export default PublicSearchButton;
