import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./Page.module.scss";
import { PageProps } from "./types";

const Page = forwardRef<HTMLDivElement, PageProps>(
  (
    {
      header,
      footer,
      children,
      scrollable = false,
      className,
      contentClassName,
      bodyClassName,
      withHeader = false,
      withBottomNav = false,
      withFooter = false,
      scrollId,
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        id={scrollId}
        className={clsx(
          styles.container,
          scrollable && styles.scrollable,
          className
        )}
      >
        <div
          className={clsx(
            styles.content,
            withHeader && styles.withHeader,
            withBottomNav && styles.withBottomNav,
            withFooter && styles.withFooter,
            contentClassName
          )}
        >
          {header}

          <div className={clsx(styles.body, bodyClassName)}>
            {children}
          </div>

          {footer}
        </div>
      </div>
    );
  }
);

Page.displayName = "Page";

export default Page;