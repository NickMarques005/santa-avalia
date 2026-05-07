import type { StateCreator } from "zustand";
import type {
  FormBuilderStore,
  RelatedDataSlice,
  RelatedDataActions,
} from "../types";

const initialState: RelatedDataSlice = {
  relatedEvent: null,
  relatedProject: null,
};

/**
 * Slice de dados relacionados (Event/Project)
 */
export const createRelatedDataSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { relatedData: RelatedDataSlice } & RelatedDataActions
> = (set) => ({
  relatedData: initialState,

  setRelatedEvent: (event) => {
    set((state) => ({
      relatedData: {
        ...state.relatedData,
        relatedEvent: event,
      },
    }));
  },

  setRelatedProject: (project) => {
    set((state) => ({
      relatedData: {
        ...state.relatedData,
        relatedProject: project,
      },
    }));
  },

  loadRelatedData: async () => {
    console.warn(
      "loadRelatedData stub - deve ser sobrescrito no store principal"
    );
  },
});

/**
 * Reset do slice
 */
export const resetRelatedDataSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  set((state) => ({
    ...state,
    relatedData: {
      ...state.relatedData,
      ...initialState,
    },
  }));
};
