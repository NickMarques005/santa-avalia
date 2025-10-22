import { Project } from "@/shared/types/features/project/project.types";

export interface MyProjectsState {
  projects: Project[];
  loading: boolean;
}

export interface MyProjectsContextType {
  projects: Project[];
  loading: boolean;
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  removeProject: (projectId: string) => void;
  setProjects: (projects: Project[]) => void;
  clearProjects: () => void;
}

export type MyProjectsAction =
  | { type: "ADD_PROJECT"; payload: Project }
  | { type: "UPDATE_PROJECT"; payload: Project }
  | { type: "REMOVE_PROJECT"; payload: string }
  | { type: "SET_PROJECTS"; payload: Project[] }
  | { type: "CLEAR_PROJECTS" }
  | { type: "SET_LOADING"; payload: boolean };
