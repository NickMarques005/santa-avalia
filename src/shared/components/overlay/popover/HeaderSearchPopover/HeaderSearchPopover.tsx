import React from "react";
import { Link } from "react-router-dom";
import { LuSearch } from "react-icons/lu";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import SearchStateFallback, {
  type SearchState,
} from "./components/SearchStateFallback";
import { HeaderSearchPopoverProps } from "./types";
import styles from "./HeaderSearchPopover.module.scss";

/**
 * Casca da busca dos headers (pública e logada): campo, resultados agrupados e um estado vazio para cada situação.
 * A fonte dos dados e o botão que abre ficam com quem usa.
 */
const HeaderSearchPopover: React.FC<HeaderSearchPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  placement = "bottom-end",
  value,
  onChange,
  query,
  minChars,
  groups,
  isFetching,
  isError,
  onRetry,
  placeholder,
  idleDescription,
  hideInput = false,
}) => {
  const trimmed = value.trim();
  const isTyping = trimmed.length >= minChars;
  const visibleGroups = isTyping
    ? groups.filter((group) => group.items.length > 0)
    : [];
  const settled = query === trimmed && !isFetching;

  let state: SearchState | null = null;
  if (!trimmed) state = "idle";
  else if (!isTyping) state = "short";
  else if (visibleGroups.length === 0)
    state = isError && settled ? "error" : settled ? "empty" : "loading";

  const handleNavigate = () => {
    onClose();
    onChange("");
  };

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement={placement}
      maxWidth={360}
      className={styles.popover}
    >
      {!hideInput && (
        <div className={styles.inputRow}>
          <LuSearch size={16} aria-hidden />
          <input
            autoFocus
            type="search"
            className={styles.input}
            value={value}
            maxLength={100}
            placeholder={placeholder}
            aria-label={placeholder}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => event.key === "Escape" && onClose()}
          />
        </div>
      )}

      <div className={styles.results}>
        {state && (
          <SearchStateFallback
            state={state}
            term={trimmed}
            minChars={minChars}
            idleDescription={idleDescription}
            onRetry={onRetry}
          />
        )}

        {visibleGroups.map((group) => (
          <section key={group.key}>
            <h2 className={styles.group}>{group.title}</h2>
            {group.items.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className={styles.item}
                onClick={handleNavigate}
              >
                <AvatarWrap
                  src={item.imageUrl}
                  alt={item.name}
                  icon={item.icon}
                  shape="rounded"
                  scheme={"neutral"}
                  variant={"outline"}
                  size={36}
                  fallbackIconSize={16}
                />
                <span className={styles.text}>
                  <span className={styles.name}>{item.name}</span>
                  {item.meta && (
                    <span className={styles.meta}>{item.meta}</span>
                  )}
                </span>
              </Link>
            ))}
          </section>
        ))}
      </div>
    </BasePopover>
  );
};

export default HeaderSearchPopover;
