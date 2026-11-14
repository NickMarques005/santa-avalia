import React from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import type { PostEventTone } from "../../helpers/postEventDisplay.helper";
import styles from "./PostEventPill.module.scss";

interface PostEventPillProps {
  label: string;
  tone: PostEventTone;
  icon?: IconType;
  title?: string;
}

const PostEventPill: React.FC<PostEventPillProps> = ({ label, tone, icon: Icon, title }) => (
  <span className={clsx(styles.pill, styles[tone])} title={title}>
    {Icon && <Icon size={12} aria-hidden="true" />}
    {label}
  </span>
);

export default PostEventPill;
