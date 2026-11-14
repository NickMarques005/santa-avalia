import React from "react";
import { LuFolder } from "react-icons/lu";
import { formatBytes } from "@/features/admin/helpers/formatOps";
import type { StorageFolderItem } from "@/features/admin/types/adminOperations.types";
import styles from "./FolderCards.module.scss";

interface FolderCardsProps {
  folders: StorageFolderItem[];
  onOpen: (prefix: string) => void;
}

// Subpastas da pasta aberta, com quantos arquivos há dentro (contando as subpastas) e quanto ocupam.
const FolderCards: React.FC<FolderCardsProps> = ({ folders, onOpen }) => (
  <div className={styles.grid}>
    {folders.map((folder) => (
      <button key={folder.prefix} type="button" className={styles.card} onClick={() => onOpen(folder.prefix)}>
        <span className={styles.icon}>
          <LuFolder size={22} />
        </span>
        <span className={styles.text}>
          <strong title={folder.label ? `${folder.label} (${folder.name})` : folder.name}>{folder.label ?? folder.name}</strong>
          <small>
            {folder.objects} {folder.objects === 1 ? "item" : "itens"} · {formatBytes(folder.bytes)}
          </small>
        </span>
      </button>
    ))}
  </div>
);

export default FolderCards;
