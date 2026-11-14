import React from "react";
import clsx from "clsx";
import { LuCircleAlert, LuCircleCheck } from "react-icons/lu";
import type { StorageFileKind } from "@/features/admin/types/adminOperations.types";
import { KIND_META } from "@/features/admin/helpers/fileDisplay";
import styles from "./FileBadges.module.scss";

export const FileStatusBadge: React.FC<{ inUse: boolean }> = ({ inUse }) => {
  const Icon = inUse ? LuCircleCheck : LuCircleAlert;
  return (
    <span className={clsx(styles.badge, inUse ? styles.inUse : styles.unused)}>
      <Icon size={13} aria-hidden />
      {inUse ? "Em uso" : "Sem uso"}
    </span>
  );
};

export const FileKindBadge: React.FC<{ kind: StorageFileKind }> = ({ kind }) => {
  const { label, icon: Icon } = KIND_META[kind];
  return (
    <span className={clsx(styles.badge, styles.kind)}>
      <Icon size={13} aria-hidden />
      {label}
    </span>
  );
};
