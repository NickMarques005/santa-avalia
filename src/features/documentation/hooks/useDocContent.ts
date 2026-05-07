import { useState, useEffect } from "react";
import { findDocItemBySlug } from "@/features/documentation/config/docConfig";

interface DocContentState {
  content: string | null;
  isLoading: boolean;
  notFound: boolean;
}

const docModules = import.meta.glob("/src/docs/**/*.md", {
  query: "?raw",
  import: "default",
});

export function useDocContent(slug: string | undefined): DocContentState {
  const [state, setState] = useState<DocContentState>({
    content: null,
    isLoading: true,
    notFound: false,
  });

  useEffect(() => {
    if (!slug) {
      setState({ content: null, isLoading: false, notFound: true });
      return;
    }

    setState({ content: null, isLoading: true, notFound: false });

    const docItem = findDocItemBySlug(slug);

    if (!docItem) {
      setState({ content: null, isLoading: false, notFound: true });
      return;
    }

    const filePath = `/src/docs/${docItem.file}.md`;
    const loader = docModules[filePath];

    if (!loader) {
      setState({ content: null, isLoading: false, notFound: true });
      return;
    }

    let cancelled = false;

    loader()
      .then((content) => {
        if (!cancelled) {
          setState({ content: content as string, isLoading: false, notFound: false });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState({ content: null, isLoading: false, notFound: true });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return state;
}