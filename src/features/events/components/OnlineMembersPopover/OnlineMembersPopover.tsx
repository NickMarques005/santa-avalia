import React, { useEffect, useMemo, useState } from "react";
import { FaUser } from "react-icons/fa6";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import BaseList from "@/shared/components/display/list/BaseList";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SkeletonContainer from "@/shared/components/feedback/skeleton/container/BaseSkeletonContainer";
import type { EventCompactMember } from "@/features/events/types/event.view.types";
import { OnlineMembersPopoverProps } from "./types";
import styles from "./OnlineMembersPopover.module.scss";

const PAGE_SIZE = 6;

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const MemberRowSkeleton: React.FC = () => (
  <div className={styles.row}>
    <SkeletonContainer
      loading
      variant="shimmer"
      borderRadius="50%"
      display="block"
      style={{ width: 28, height: 28 }}
    >
      <div style={{ width: 28, height: 28 }} />
    </SkeletonContainer>
    <SkeletonContainer
      loading
      variant="shimmer"
      borderRadius="4px"
      display="block"
      style={{ width: "70%", height: 12 }}
    >
      <div style={{ width: "70%", height: 12 }} />
    </SkeletonContainer>
  </div>
);

const MemberRow: React.FC<{ member: EventCompactMember }> = ({ member }) => (
  <div className={styles.row}>
    <div className={styles.avatar}>
      {member.avatar ? (
        <img src={member.avatar} alt={member.name} />
      ) : (
        <FaUser size={14} color="#888" />
      )}
    </div>
    <span className={styles.name}>{member.name}</span>
  </div>
);

// Lista de quem está online no evento agora — acionado a partir do
// "{onlineCount} online agora" do header/cards que consomem useEventPresence().
// Busca e paginação rodam client-side sobre a snapshot de presença do socket
// (conjunto naturalmente pequeno — só quem está conectado agora).
const OnlineMembersPopover: React.FC<OnlineMembersPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  members,
  onlineCount,
  isLoading = false,
}) => {
  const count = onlineCount ?? members.length;
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // reseta busca/paginação a cada fechamento, pra sempre reabrir do início
  useEffect(() => {
    if (!isOpen) {
      setSearch("");
      setPage(1);
    }
  }, [isOpen]);

  const filteredMembers = useMemo(() => {
    const query = normalize(search.trim());
    if (!query) return members;
    return members.filter((member) => normalize(member.name).includes(query));
  }, [members, search]);

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedMembers = filteredMembers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement="bottom-end"
      maxWidth={280}
      maxHeight={400}
      className={styles.popover}
      overflowEnabled={false}
    >
      <div className={styles.header}>
        <span className={styles.title}>
          {isLoading ? "Carregando..." : `${count} online agora`}
        </span>
      </div>

      {!isLoading && members.length > 1 && (
        <div className={styles.searchRow}>
          <SearchDynamicInputField
            value={search}
            onChange={handleSearchChange}
            placeholder="Buscar membro..."
            inputSize="sm"
          />
        </div>
      )}

      <BaseList
        items={paginatedMembers}
        renderItem={(member) => <MemberRow member={member} />}
        initialLoading={isLoading}
        initialLoadingComponent={
          <div className={styles.skeletonListContainer}>
            {Array.from({ length: 4 }).map((_, i) => (
              <MemberRowSkeleton key={i} />
            ))}
          </div>
        }
        emptyComponent={
          <div className={styles.empty}>
            {search ? "Nenhum membro encontrado." : "Ninguém online no momento."}
          </div>
        }
        scrollable
        gap={2}
        usePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
        paginationSize="sm"
        paginationMaxVisiblePages={4}
        paginationShowFirstLast={false}
      />
    </BasePopover>
  );
};

export default OnlineMembersPopover;
