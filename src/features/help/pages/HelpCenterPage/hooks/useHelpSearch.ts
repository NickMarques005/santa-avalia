import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { HelpSubPaths, CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";

interface UseHelpSearchReturn {
  query: string;
  setQuery: (value: string) => void;
  handleSearch: (value?: string) => void;
}

const useHelpSearch = (): UseHelpSearchReturn => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState<string>("");

  // Pré-popula o input se vier com ?q= na URL
  useEffect(() => {
    const paramQuery = searchParams.get("q");
    if (paramQuery) {
      setQuery(paramQuery);
    }
  }, [searchParams]);

  const handleSearch = (value?: string) => {
    const term = (value ?? query).trim();
    if (!term) return;

    navigate(`${CompleteHelpPaths.ROOT}/${HelpSubPaths.FAQ}?q=${encodeURIComponent(term)}`);
  };

  return {
    query,
    setQuery,
    handleSearch,
  };
};

export default useHelpSearch;