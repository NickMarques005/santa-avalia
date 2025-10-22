import React, { useReducer, useEffect } from "react";
import { MyProjectsContext } from "./MyProjectsContext";
import { MyProjectsAction, MyProjectsState } from "./types";
import { Project } from "@/shared/types/features/project/project.types";
import { mockMyProjects } from "@/shared/mocks/myProjectsMockData";

const initialState: MyProjectsState = {
  projects: [],
  loading: false,
};

const reducer = (state: MyProjectsState, action: MyProjectsAction): MyProjectsState => {
  switch (action.type) {
    case "ADD_PROJECT":
      return { ...state, projects: [action.payload, ...state.projects] };
    case "UPDATE_PROJECT":
      return {
        ...state,
        projects: state.projects.map(p => (p.id === action.payload.id ? action.payload : p)),
      };
    case "REMOVE_PROJECT":
      return { ...state, projects: state.projects.filter(p => p.id !== action.payload) };
    case "SET_PROJECTS":
      return { ...state, projects: action.payload };
    case "CLEAR_PROJECTS":
      return { ...state, projects: [] };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const MyProjectsProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // mock init (substitua por fetch se precisar)
  useEffect(() => {
    dispatch({ type: "SET_PROJECTS", payload: mockMyProjects as Project[] });
  }, []);

  const addProject = (project: Project) => dispatch({ type: "ADD_PROJECT", payload: project });
  const updateProject = (project: Project) => dispatch({ type: "UPDATE_PROJECT", payload: project });
  const removeProject = (projectId: string) => dispatch({ type: "REMOVE_PROJECT", payload: projectId });
  const setProjects = (projects: Project[]) => dispatch({ type: "SET_PROJECTS", payload: projects });
  const clearProjects = () => dispatch({ type: "CLEAR_PROJECTS" });

  return (
    <MyProjectsContext.Provider
      value={{
        projects: state.projects,
        loading: state.loading,
        addProject,
        updateProject,
        removeProject,
        setProjects,
        clearProjects,
      }}
    >
      {children}
    </MyProjectsContext.Provider>
  );
};
