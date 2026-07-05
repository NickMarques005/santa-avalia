import type React from "react";

export interface FilterControls<T = string> {
  selected: T | undefined;
  onChange: (value: T | undefined) => void;
  setSelected?: (v: string | T | null | undefined) => void;
  reset?: () => void;
}

export interface SorterControls<T = string> {
  selected: T | undefined;
  onChange: (value: T | string | null | undefined) => void;
  setSelected?: (v: T | string | null | undefined) => void;
  reset?: () => void;
}

export interface ViewToggleControls<T = string> {
  selected: T | undefined;
  onChange: (newValue: T) => void;
  reset?: () => void;
}

export interface SearchInputControls {
  search: string;
  onSearchChange: (value: string | React.ChangeEvent<HTMLInputElement>) => void;
}