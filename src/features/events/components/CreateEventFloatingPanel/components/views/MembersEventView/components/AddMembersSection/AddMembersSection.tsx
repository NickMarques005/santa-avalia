import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import styles from "./AddMembersSection.module.scss";
import { AppUser } from "@/shared/types/user/user.types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import SearchMemberOptionCard from "@/shared/components/display/card/user/SearchMemberOptionCard";
import MuiAutoCompleteInput from "@/shared/mui/components/input/MuiAutoCompleteInput";

export type SearchSource =
  | AppUser[]
  | ((q: string) => Promise<AppUser[]>)
  | {
      setSearch?: (q: string) => void;
      lastResult?: AppUser[];
      isLoading?: boolean;
      fetchNextPage?: () => void;
      hasNextPage?: boolean;
    };

interface Props {
  onAddUsers: (users: AppUser[]) => void;
  excludedIds?: Set<string>;
  searchSource?: SearchSource;
}

const AddMembersSection: React.FC<Props> = ({
  onAddUsers,
  excludedIds = new Set(),
  searchSource = [],
}) => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [options, setOptions] = useState<AppUser[]>([]);
  const [loadingLocal, setLoadingLocal] = useState(false);

  const isControllerMode =
    typeof searchSource === "object" &&
    !Array.isArray(searchSource) &&
    !(typeof searchSource === "function");

  const controller = isControllerMode ? searchSource : null;

  const controllerLastResult = controller?.lastResult;
  const controllerIsLoading = !!controller?.isLoading;

  const controllerOptions = useMemo(
    () => (controllerLastResult ?? []).filter((r) => !excludedIds.has(r.id)),
    [controllerLastResult, excludedIds],
  );

  const controllerLoading = useMemo(
    () => controllerIsLoading,
    [controllerIsLoading],
  );

  const defaultRole = "avaliador" as unknown as UserRole;

  const buildTempUserFromFreeText = useCallback((value: string): AppUser => {
    const normalized = value.trim();
    const username = normalized.toLowerCase().replace(/\s+/g, ".");
    const tempId = `temp-${Date.now()}`;
    return {
      id: tempId,
      name: normalized,
      username,
      email: `${username}@local.test`,
      role: defaultRole,
      avatar: undefined,
    } as AppUser;
  }, []);

  const handleAddAndClose = useCallback(
    (user: AppUser) => {
      onAddUsers([user]);
      setQuery("");
      setOpen(false);
      setOptions([]);
      inputRef.current?.focus();
    },
    [onAddUsers],
  );

  useEffect(() => {
    if (isControllerMode) return;

    let active = true;
    if (!query) {
      setOptions([]);
      return;
    }

    setLoadingLocal(true);
    const t = window.setTimeout(async () => {
      try {
        if (typeof searchSource === "function") {
          const fn = searchSource as (q: string) => Promise<AppUser[]>;
          const res = await fn(query.trim());
          if (!active) return;
          setOptions(res.filter((r) => !excludedIds.has(r.id)));
        } else {
          const list = searchSource as AppUser[];
          const lower = query.trim().toLowerCase();
          const res = list.filter(
            (u) =>
              (u.name || "").toLowerCase().includes(lower) ||
              (u.username || "").toLowerCase().includes(lower) ||
              (u.email || "").toLowerCase().includes(lower),
          );
          if (!active) return;
          setOptions(res.filter((r) => !excludedIds.has(r.id)));
        }
      } catch (err) {
        console.error("AddMembersSection legacy search error", err);
        if (active) setOptions([]);
      } finally {
        if (active) setLoadingLocal(false);
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [query, searchSource, excludedIds, isControllerMode]);

  useEffect(() => {
    if (!isControllerMode) return;
    setOptions(controllerOptions);
  }, [controllerOptions, isControllerMode]);

  const handleInputChange = useCallback(
    (value: string) => {
      setQuery(value);
      if (isControllerMode && controller?.setSearch) {
        controller.setSearch(value);
      }
    },
    [controller, isControllerMode],
  );

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key !== "Enter") return;
    const v = query.trim();
    if (v.length === 0) return;
    const exact = options.find(
      (o) =>
        o.name.toLowerCase() === v.toLowerCase() ||
        (o.username || "").toLowerCase() === v.toLowerCase(),
    );
    if (exact) {
      e.preventDefault();
      handleAddAndClose(exact);
      return;
    }
    e.preventDefault();
    handleAddAndClose(buildTempUserFromFreeText(v));
  };

  const loading = isControllerMode ? controllerLoading : loadingLocal;

  return (
    <ContentSection
      title="Membros do Evento"
      description="Adicione membros ao evento por busca. Selecione um usuário na lista para adicioná-lo rapidamente."
    >
      <MuiAutoCompleteInput<never, AppUser>
        options={options}
        inputValue={query}
        onInputChange={handleInputChange}
        loading={loading}
        freeSolo
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        placeholder="Buscar membros por nome ou username"
        getOptionLabel={(opt) =>
          typeof opt === "string" ? opt : opt.name || opt.username || ""
        }
        isOptionEqualToValue={(a, b) => a.id === b.id}
        renderOption={(props, opt) => (
          <li {...props} key={opt.id} className={styles.option}>
            <SearchMemberOptionCard
              user={opt}
              onAdd={handleAddAndClose}
              excluded={excludedIds.has(opt.id)}
            />
          </li>
        )}
        onChange={(user) => {
          if (user && !excludedIds.has(user.id)) handleAddAndClose(user);
        }}
        onKeyDown={handleKeyDown}
        inputRef={inputRef}
      />
    </ContentSection>
  );
};

export default React.memo(AddMembersSection);
