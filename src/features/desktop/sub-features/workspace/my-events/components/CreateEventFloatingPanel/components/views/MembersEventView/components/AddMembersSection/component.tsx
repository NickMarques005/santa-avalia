import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import FormSection from "@/shared/components/form/FormSection";
import styles from "./AddMembersSection.module.scss";
import { AppUser } from "@/shared/types/user/user.types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import SearchMemberOption from "../SearchMemberOption";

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

const AddMembersSection: React.FC<Props> = ({ onAddUsers, excludedIds = new Set(), searchSource = [] }) => {
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const inputRef = useRef<HTMLInputElement | null>(null);

    // local state for legacy (function/array) modes
    const [options, setOptions] = useState<AppUser[]>([]);
    const [loadingLocal, setLoadingLocal] = useState(false);

    // detect controller mode
    const isControllerMode =
        typeof searchSource === "object" && !Array.isArray(searchSource) && !(typeof searchSource === "function");

    // controller typed (may be null)
    const controller = (isControllerMode ? searchSource : null);

    // memoize controller values to keep stable deps
    const controllerLastResult = controller?.lastResult;
    const controllerIsLoading = !!controller?.isLoading;

    const controllerOptions = useMemo(() => (controllerLastResult ?? []).filter((r) => !excludedIds.has(r.id)), [
        controllerLastResult,
        // note: excludedIds is a Set, its reference must be stable for correct memo; parent should memoize it.
        excludedIds,
    ]);

    const controllerLoading = useMemo(() => controllerIsLoading, [controllerIsLoading]);

    // helper: build temp user
    const defaultRole = ("avaliador" as unknown) as UserRole;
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

    // Add and cleanup
    const handleAddAndClose = useCallback(
        (user: AppUser) => {
            onAddUsers([user]);
            setQuery("");
            setOpen(false);
            setOptions([]);
            inputRef.current?.focus();
        },
        [onAddUsers]
    );

    // handle selection from list (onChange)
    const handleSelect = useCallback(
        (_: unknown, value: unknown | null) => {
            if (!value) return;
            if (typeof value === "string") {
                const temp = buildTempUserFromFreeText(value);
                if (!excludedIds.has(temp.id)) handleAddAndClose(temp);
            } else {
                const user = value as AppUser;
                if (!excludedIds.has(user.id)) handleAddAndClose(user);
            }
        },
        [buildTempUserFromFreeText, excludedIds, handleAddAndClose]
    );

    // Legacy / fallback search: function or array
    // Debounce only for legacy function/array path
    useEffect(() => {
        if (isControllerMode) return; // controller handles search externally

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
                    // local array
                    const list = searchSource as AppUser[];
                    const lower = query.trim().toLowerCase();
                    const res = list.filter(
                        (u) =>
                            (u.name || "").toLowerCase().includes(lower) ||
                            (u.username || "").toLowerCase().includes(lower) ||
                            (u.email || "").toLowerCase().includes(lower)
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

    // When controller provides lastResult, sync options
    useEffect(() => {
        if (!isControllerMode) return;
        // controllerOptions already filtered & memoized above
        setOptions(controllerOptions);
    }, [controllerOptions, isControllerMode]);

    // when using controller mode: call controller.setSearch on input change (no debounce here, hook handles debounce)
    const handleInputChange = useCallback(
        (_: unknown, value: string) => {
            setQuery(value);
            if (isControllerMode && controller?.setSearch) {
                controller.setSearch(value);
            }
        },
        [controller, isControllerMode]
    );

    // keyboard enter handling (for freeSolo)
    const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
        if (e.key !== "Enter") return;
        const v = query.trim();
        if (v.length === 0) return;
        const exact = options.find((o) => o.name.toLowerCase() === v.toLowerCase() || (o.username || "").toLowerCase() === v.toLowerCase());
        if (exact) {
            e.preventDefault();
            handleAddAndClose(exact);
            return;
        }
        e.preventDefault();
        const temp = buildTempUserFromFreeText(v);
        handleAddAndClose(temp);
    };

    const loading = isControllerMode ? controllerLoading : loadingLocal;

    return (
        <FormSection
            title={"Membros do Evento"}
            description={"Adicione membros ao evento por busca. Selecione um usuário na lista para adicioná-lo rapidamente."}
        >
            <div className={styles.autocompleteRow}>
                <Autocomplete
                    freeSolo
                    disablePortal={false}
                    open={open}
                    onOpen={() => setOpen(true)}
                    onClose={() => setOpen(false)}
                    options={options}
                    getOptionLabel={(option) => (typeof option === "string" ? option : option.name || option.username || "")}
                    onInputChange={handleInputChange}
                    inputValue={query}
                    loading={loading}
                    onChange={handleSelect}
                    renderOption={(props, option) => (
                        <li {...props} key={option.id} className={styles.option}>
                            <SearchMemberOption user={option} onAdd={(user) => handleAddAndClose(user)} excluded={excludedIds.has(option.id)} />
                        </li>
                    )}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            inputRef={(node) => {
                                const maybeRef = params.inputProps?.ref;
                                if (typeof maybeRef === "function") {
                                    try {
                                        maybeRef(node);
                                    } catch {
                                        console.warn("Houve um erro no input de search.");
                                    }
                                } else if (maybeRef && typeof maybeRef === "object") {
                                    try {
                                        (maybeRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
                                    } catch {
                                        console.warn("Houve um erro no input de search.");
                                    }
                                }
                                inputRef.current = node;
                            }}
                            label="Buscar membros por nome ou username"
                            placeholder="Digite o nome de usuário"
                            size="small"
                            onKeyDown={handleKeyDown}
                            slotProps={{
                                input: {
                                    ...params.InputProps,
                                    endAdornment: (
                                        <>
                                            {loading ? <CircularProgress size={18} /> : null}
                                            {params.InputProps?.endAdornment}
                                        </>
                                    ),
                                }
                            }}
                        />
                    )}
                    slotProps={{
                        listbox: { className: styles.listbox },
                    }}
                />
            </div>
        </FormSection>
    );
};

export default React.memo(AddMembersSection);