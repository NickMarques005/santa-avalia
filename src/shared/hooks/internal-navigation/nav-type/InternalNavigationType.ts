export type ViewKey = string;

export interface NavigationState {
  currentView: ViewKey;
  history: ViewKey[];
}