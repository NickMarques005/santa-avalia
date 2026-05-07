import { useState, useCallback } from "react";

interface FormCollapseState {
  sections: Record<string, boolean>;
  contentItems: Record<string, boolean>;
}

export const useFormBuilderCollapsingBehavior = () => {
  const [collapseState, setCollapseState] = useState<FormCollapseState>({
    sections: {},
    contentItems: {},
  });

  const isSectionCollapsed = useCallback(
    (sectionId: string): boolean => collapseState.sections[sectionId] ?? false,
    [collapseState]
  );

  const toggleSectionCollapse = useCallback((sectionId: string) => {
    setCollapseState((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [sectionId]: !prev.sections[sectionId],
      },
    }));
  }, []);

  const collapseSection = useCallback((sectionId: string) => {
    setCollapseState((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [sectionId]: true,
      },
    }));
  }, []);

  const expandSection = useCallback((sectionId: string) => {
    setCollapseState((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [sectionId]: false,
      },
    }));
  }, []);

  const isContentCollapsed = useCallback(
    (contentId: string): boolean => collapseState.contentItems[contentId] ?? false,
    [collapseState]
  );

  const toggleContentCollapse = useCallback((contentId: string) => {
    setCollapseState((prev) => ({
      ...prev,
      contentItems: {
        ...prev.contentItems,
        [contentId]: !prev.contentItems[contentId],
      },
    }));
  }, []);

  const collapseContent = useCallback((contentId: string) => {
    setCollapseState((prev) => ({
      ...prev,
      contentItems: {
        ...prev.contentItems,
        [contentId]: true,
      },
    }));
  }, []);

  const expandContent = useCallback((contentId: string) => {
    setCollapseState((prev) => ({
      ...prev,
      contentItems: {
        ...prev.contentItems,
        [contentId]: false,
      },
    }));
  }, []);

  const collapseAllContentInSection = useCallback((contentIds: string[]) => {
    setCollapseState((prev) => {
      const newItems = { ...prev.contentItems };
      contentIds.forEach((id) => {
        newItems[id] = true;
      });
      return { ...prev, contentItems: newItems };
    });
  }, []);

  const expandAllContentInSection = useCallback((contentIds: string[]) => {
    setCollapseState((prev) => {
      const newItems = { ...prev.contentItems };
      contentIds.forEach((id) => {
        newItems[id] = false;
      });
      return { ...prev, contentItems: newItems };
    });
  }, []);

  const toggleAllContentInSection = useCallback(
    (contentIds: string[]) => {
      const allCollapsed = contentIds.length > 0 && contentIds.every((id) => collapseState.contentItems[id] === true);
      if (allCollapsed) {
        expandAllContentInSection(contentIds);
      } else {
        collapseAllContentInSection(contentIds);
      }
    },
    [collapseState, expandAllContentInSection, collapseAllContentInSection]
  );

  const areAllContentCollapsedInSection = useCallback(
    (contentIds: string[]): boolean => {
      if (contentIds.length === 0) return false;
      return contentIds.every((id) => collapseState.contentItems[id] === true);
    },
    [collapseState]
  );

  const resetCollapseState = useCallback(() => {
    setCollapseState({
      sections: {},
      contentItems: {},
    });
  }, []);

  const cleanupContent = useCallback((activeContentIds: string[]) => {
    setCollapseState((prev) => {
      const idSet = new Set(activeContentIds);
      const newContentItems: Record<string, boolean> = {};
      Object.keys(prev.contentItems).forEach((id) => {
        if (idSet.has(id)) {
          newContentItems[id] = prev.contentItems[id];
        }
      });
      return { ...prev, contentItems: newContentItems };
    });
  }, []);

  const cleanupSections = useCallback((activeSectionIds: string[]) => {
    setCollapseState((prev) => {
      const idSet = new Set(activeSectionIds);
      const newSections: Record<string, boolean> = {};
      Object.keys(prev.sections).forEach((id) => {
        if (idSet.has(id)) {
          newSections[id] = prev.sections[id];
        }
      });
      return { ...prev, sections: newSections };
    });
  }, []);

  return {
    collapseState,

    isSectionCollapsed,
    toggleSectionCollapse,
    collapseSection,
    expandSection,

    isContentCollapsed,
    toggleContentCollapse,
    collapseContent,
    expandContent,

    collapseAllContentInSection,
    expandAllContentInSection,
    toggleAllContentInSection,
    areAllContentCollapsedInSection,

    resetCollapseState,
    cleanupContent,
    cleanupSections,
  };
};

export type UseFormBuilderCollapseReturn = ReturnType<typeof useFormBuilderCollapsingBehavior>;
