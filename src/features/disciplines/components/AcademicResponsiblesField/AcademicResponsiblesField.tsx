import React, { useMemo, useState } from "react";
import { FaUser } from "react-icons/fa";
import { LuX, LuUserPlus, LuUsersRound } from "react-icons/lu";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import ImageUploadField from "@/shared/components/controls/input/ImageUploadField";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SearchMemberOptionCard from "@/features/user/components/_cards/SearchMemberOptionCard";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import { useOptionalCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useGetEventMembers } from "@/features/events/services/useGetEventMembers.api";
import { AcademicResponsible } from "@/shared/types/discipline/discipline.types";
import { AcademicResponsiblesFieldProps } from "./types";
import styles from "./AcademicResponsiblesField.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";

const AcademicResponsiblesField: React.FC<AcademicResponsiblesFieldProps> = ({
  value,
  onChange,
}) => {
  // Sem provider (ex.: template de disciplina) não há evento: some a busca
  // de membros e resta o cadastro manual de responsáveis.
  const editEvent = useOptionalCurrentEditEvent();
  const eventId = editEvent?.currentEvent?.event?.id ?? null;
  const canSearchMembers = !!editEvent;

  const membersQuery = useGetEventMembers({ eventId, limit: 100 });
  const members = useMemo(
    () => membersQuery.data?.data ?? [],
    [membersQuery.data],
  );

  const [search, setSearch] = useState("");
  const addedIds = useMemo(
    () => new Set(value.map((r) => r.id).filter((id): id is string => !!id)),
    [value],
  );

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return members
      .filter(
        (m) =>
          (m.name || "").toLowerCase().includes(q) ||
          (m.username || "").toLowerCase().includes(q) ||
          (m.email || "").toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [members, search]);

  const [newName, setNewName] = useState("");
  const newAvatar = useImageHandling({ context: "academic-responsible" });

  const removeAt = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const addResponsible = (responsible: AcademicResponsible) => {
    onChange([...value, responsible]);
  };

  const handleAddFromMember = (member: (typeof members)[number]) => {
    addResponsible({
      id: member.id,
      name: member.name,
      avatarUrl: member.avatar,
      username: member.username,
    });
    setSearch("");
  };

  const handleAddFromScratch = () => {
    const name = newName.trim();
    if (!name) return;
    addResponsible({
      name,
      avatarUrl: newAvatar.previewUrl ?? undefined,
    });
    setNewName("");
    newAvatar.reset(null, null);
  };

  return (
    <div className={styles.field}>
      {value.length === 0 ? (
        <EmptyStateFallback
          size="compact"
          title="Nenhum responsável adicionado ainda"
          icon={<LuUsersRound />}
        />
      ) : (
        <div className={styles.list}>
          {value.map((responsible, index) => (
            <div
              key={responsible.id ?? `${responsible.name}-${index}`}
              className={styles.item}
            >
              <AvatarWrap
                src={responsible.avatarUrl}
                alt={responsible.name}
                icon={FaUser}
                shape="circle"
                size={32}
              />
              <div className={styles.itemText}>
                <span className={styles.itemName}>{responsible.name}</span>
                {responsible.username && (
                  <span className={styles.itemMeta}>
                    @{responsible.username}
                  </span>
                )}
              </div>
              <IconToggleButton
                icon={LuX}
                ariaLabel={`Remover ${responsible.name}`}
                variant="ghost"
                scheme="neutral"
                size="xs"
                radius="circle"
                onClick={() => removeAt(index)}
              />
            </div>
          ))}
        </div>
      )}

      {canSearchMembers && (
      <CustomWrapper variant={"outlined"} padding={"0.75rem"}>
        <div className={styles.addBlock}>
          <span className={styles.blockLabel}>Buscar membro do evento</span>
          <SearchDynamicInputField
            value={search}
            onChange={setSearch}
            placeholder="Buscar por nome ou username..."
            inputSize="sm"
            variant="filled"
          />
          {search.trim() && (
            <div className={styles.searchResults}>
              {searchResults.length === 0 ? (
                <span className={styles.noResults}>
                  Nenhum membro encontrado.
                </span>
              ) : (
                searchResults.map((member) => (
                  <SearchMemberOptionCard
                    key={member.id}
                    user={member}
                    onAdd={handleAddFromMember}
                    excluded={addedIds.has(member.id)}
                    compact
                  />
                ))
              )}
            </div>
          )}
        </div>
      </CustomWrapper>
      )}
      <CustomWrapper variant={"outlined"} padding={"0.75rem"}>
        <div className={styles.addBlock}>
          <span className={styles.blockLabel}>
            {canSearchMembers
              ? "Ou cadastre um novo responsável"
              : "Cadastre um responsável"}
          </span>
          <div className={styles.newResponsibleRow}>
            <ImageUploadField
              previewUrl={newAvatar.previewUrl}
              uploading={newAvatar.uploading}
              onSelectImage={newAvatar.handleSelectImage}
              onRemoveImage={
                newAvatar.previewUrl
                  ? () => void newAvatar.handleRemoveImage()
                  : undefined
              }
              placeholderIcon={FaUser}
              placeholderText="Avatar"
              size={56}
            />
            <FormInputField
              id="academic-responsible-new-name"
              placeholder="Nome do responsável"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              theme="default"
              showErrorBalloon={false}
            />
            <Button
              type="button"
              variant="outline"
              scheme="primary"
              size="sm"
              leftIcon={LuUserPlus}
              disabled={!newName.trim()}
              onClick={handleAddFromScratch}
            >
              Adicionar
            </Button>
          </div>
        </div>
      </CustomWrapper>
    </div>
  );
};

export default AcademicResponsiblesField;
