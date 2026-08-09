import { forwardRef } from "react";
import ScreenBackdrop from "./ScreenBackdrop";
import ScreenPanel from "./ScreenPanel";
import ScreenBody, { ScreenBodyProps } from "./ScreenBody";

export interface ScreenFrameProps {
  header?: React.ReactNode;
  children: React.ReactNode;

  backdropClassName?: string;
  panelClassName?: string;
  bodyClassName?: string;

  bodyVariant?: ScreenBodyProps["variant"];

  // Controles para pular camadas quando o consumidor só precisa de parte da
  // composição. Ex: um modal que só precisa do backdrop e do panel, sem o body.
  withBackdrop?: boolean;
  withBody?: boolean;
}

const ScreenFrame = forwardRef<HTMLElement, ScreenFrameProps>(
  (
    {
      header,
      children,
      backdropClassName,
      panelClassName,
      bodyClassName,
      bodyVariant = "default",
      withBackdrop = true,
      withBody = true,
    },
    ref,
  ) => {
    const inner = (
      <ScreenPanel className={panelClassName}>
        {header}
        {withBody ? (
          <ScreenBody className={bodyClassName} variant={bodyVariant}>
            {children}
          </ScreenBody>
        ) : (
          children
        )}
      </ScreenPanel>
    );

    if (!withBackdrop) return inner;

    return (
      <ScreenBackdrop ref={ref} className={backdropClassName}>
        {inner}
      </ScreenBackdrop>
    );
  },
);

ScreenFrame.displayName = "ScreenFrame";

export default ScreenFrame;
