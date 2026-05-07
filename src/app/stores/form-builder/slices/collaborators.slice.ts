import type { StateCreator } from "zustand";
import type {
  FormBuilderStore,
  CollaboratorsSlice,
  CollaboratorsActions,
} from "../types";

const initialState: CollaboratorsSlice = {
  activeCollaborators: [],
};

/**
 * Slice de colaboradores ativos
 */
export const createCollaboratorsSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { collaborators: CollaboratorsSlice } & CollaboratorsActions
> = (set) => ({
  collaborators: initialState,

  setCollaborators: (collaborators) => {
    set((state) => ({
      collaborators: {
        ...state.collaborators,
        activeCollaborators: collaborators,
      },
    }));
  },

  addCollaborator: (collaborator) => {
    set((state) => ({
      collaborators: {
        ...state.collaborators,
        activeCollaborators: [
          ...state.collaborators.activeCollaborators,
          collaborator,
        ],
      },
    }));
  },

  removeCollaborator: (userId) => {
    set((state) => ({
      collaborators: {
        ...state.collaborators,
        activeCollaborators: state.collaborators.activeCollaborators.filter(
          (c) => c.id !== userId
        ),
      },
    }));
  },

  loadCollaborators: async () => {
    // Implementação movida para api.actions.ts
    throw new Error(
      "loadCollaborators deve ser implementado em api.actions.ts"
    );
  },
});

/**
 * Reset do slice
 */
export const resetCollaboratorsSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  set((state) => ({
    ...state,
    collaborators: {
      ...state.collaborators,
      activeCollaborators: [],
    },
  }));
};
