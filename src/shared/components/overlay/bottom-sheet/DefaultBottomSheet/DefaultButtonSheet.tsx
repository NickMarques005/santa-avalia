import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import styles from "./DefaultBottomSheet.module.scss";
import clsx from "clsx";
import { DefaultBottomSheetProps } from "./types";

export default function DefaultBottomSheet({
  open,
  onClose,
  children,
  ariaLabel = "Painel",
  variant = "light",
  title,
  titleIcon: TitleIcon,
  headerExtra,
  maxHeightVh = 80,
  roundedSize = "1.25rem",
  headerClassName,
  contentClassName,
  footer,
}: DefaultBottomSheetProps) {
  return (
    <DefaultDrawer
      open={open}
      onClose={onClose}
      side="bottom"
      ariaLabel={ariaLabel}
      variant={variant}
      rounded
      roundedSize={roundedSize}
    >
      <div
        className={styles.sheetBody}
        style={{ maxHeight: `${maxHeightVh}vh` }}
      >
        {title && (
          <div className={clsx(styles.header, headerClassName)}>
            <h2 className={styles.title}>
              {TitleIcon && <TitleIcon size={18} aria-hidden="true" />}
              {title}
            </h2>
            {headerExtra}
          </div>
        )}
        <div className={clsx(styles.content, contentClassName)}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </DefaultDrawer>
  );
}
