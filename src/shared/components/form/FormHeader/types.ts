import React from "react";

export interface FormHeaderProps {
  title: string;
  description?: string;
  topContent?: React.ReactNode;
  titleRightContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  bottomContent?: React.ReactNode;
  className?: string;
}
