import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

interface UseHelpFaqQueryReturn {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}

const useHelpFaqQuery = (): UseHelpFaqQueryReturn => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    return searchParams.get("q") ?? "";
  });

  // Reage se o parâmetro mudar sem desmontar o componente
  useEffect(() => {
    const param = searchParams.get("q");
    if (param !== null) {
      setSearchQuery(param);
    }
  }, [searchParams]);

  return { searchQuery, setSearchQuery };
};

export default useHelpFaqQuery;