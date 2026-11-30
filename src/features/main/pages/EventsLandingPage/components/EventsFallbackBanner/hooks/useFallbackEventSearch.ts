import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { allEventsPath } from "@/features/main/constants/publicEventPaths";

/** Busca do banner: leva a /eventos/explorar com `?q=` (o mesmo param que a página lê); vazia, sem filtro. */
export function useFallbackEventSearch() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  const submitSearch = () => {
    const term = searchValue.trim();
    navigate(term ? `${allEventsPath()}?${new URLSearchParams({ q: term })}` : allEventsPath());
  };

  return { searchValue, onSearchChange: setSearchValue, onSearchSubmit: submitSearch };
}
